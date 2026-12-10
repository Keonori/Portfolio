"""Export aggregate portfolio analytics from PostHog EU Cloud as JSON."""

import argparse
import json
import os
import urllib.request

PROJECT_ID = 393707
QUERY_URL = f"https://eu.posthog.com/api/projects/{PROJECT_ID}/query/"
KEY_NAME = "POSTHOG_PERSONAL_API_KEY"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BREAKDOWN_LIMIT = 10_000


def load_key():
    key = os.environ.get(KEY_NAME, "").strip()
    if key:
        return key

    try:
        with open(os.path.join(ROOT, ".env"), encoding="utf-8-sig") as env_file:
            for line in env_file:
                name, separator, value = line.strip().removeprefix("export ").partition("=")
                if not separator or name.strip() != KEY_NAME:
                    continue
                value = value.strip()
                if value.startswith(("'", '"')):
                    quote_end = value.find(value[0], 1)
                    if quote_end == -1:
                        raise ValueError(f"{KEY_NAME}: кавычка в .env не закрыта.")
                    key = value[1:quote_end].strip()
                else:
                    key = value.split("#", 1)[0].strip()
    except FileNotFoundError:
        pass
    return key


def run_query(key, report_section, query):
    data = json.dumps({"query": {"kind": "HogQLQuery", "query": query}}).encode("utf-8")
    request = urllib.request.Request(
        QUERY_URL,
        data=data,
        headers={"Accept": "application/json", "Content-Type": "application/json"},
    )
    request.add_unredirected_header("Authorization", f"Bearer {key}")
    try:
        with urllib.request.urlopen(request, timeout=60) as response:
            result = json.load(response)
    except urllib.request.HTTPError as error:
        if error.code in (401, 403):
            detail = "проверь личный API-ключ, scope query:read и доступ к проекту"
        elif error.code == 429:
            detail = "достигнут лимит запросов, повтори позже"
        else:
            detail = "PostHog отклонил запрос"
        raise RuntimeError(f"{report_section}: HTTP {error.code}, {detail}.") from error
    except (OSError, ValueError) as error:
        raise RuntimeError(f"{report_section}: ошибка сети или ответа PostHog ({error}).") from error

    if not isinstance(result, dict):
        raise RuntimeError(f"{report_section}: неожиданный формат ответа PostHog.")
    columns, rows = result.get("columns"), result.get("results")
    if (
        not isinstance(columns, list)
        or not columns
        or not all(isinstance(column, str) for column in columns)
        or not isinstance(rows, list)
        or any(not isinstance(row, list) or len(row) != len(columns) for row in rows)
    ):
        raise RuntimeError(f"{report_section}: в ответе PostHog отсутствует таблица результатов.")
    return [dict(zip(columns, row)) for row in rows]


def single_row(key, section, query, expected_columns):
    rows = run_query(key, section, query)
    if len(rows) != 1 or not set(expected_columns).issubset(rows[0]):
        raise RuntimeError(f"{section}: PostHog вернул неожиданные итоги.")
    return rows[0]


def fetch_report(key, days):
    overview = single_row(key, "Посещаемость", f"""
        WITH now('UTC') AS window_end, window_end - toIntervalDay({days}) AS window_start
        SELECT toUnixTimestamp(window_start) AS start_timestamp,
               toUnixTimestamp(window_end) AS end_timestamp,
               toString(window_start) AS start_utc,
               toString(window_end) AS end_utc,
               uniqExact(distinct_id) AS unique_visitors,
               count() AS pageviews
        FROM events
        WHERE event = '$pageview'
          AND timestamp >= window_start AND timestamp < window_end
    """, ("start_timestamp", "end_timestamp", "start_utc", "end_utc", "unique_visitors", "pageviews"))

    # Reuse the same UTC window in every query, including requests that cross midnight.
    start = int(overview.pop("start_timestamp"))
    end = int(overview.pop("end_timestamp"))
    event_window = f"timestamp >= toDateTime({start}) AND timestamp < toDateTime({end})"

    breakdowns = run_query(key, "Аудитория и источники", f"""
        SELECT tupleElement(bucket, 1) AS dimension,
               tupleElement(bucket, 2) AS value,
               tupleElement(bucket, 3) AS country,
               count() AS pageviews,
               uniqExact(distinct_id) AS unique_visitors
        FROM (
            SELECT distinct_id, arrayJoin([
                tuple('country', toString(properties.$geoip_country_name), ''),
                tuple('city', toString(properties.$geoip_city_name), toString(properties.$geoip_country_name)),
                tuple('device', toString(properties.$device_type), ''),
                tuple('os', toString(properties.$os), ''),
                tuple('browser', toString(properties.$browser), ''),
                tuple('referring_domain', toString(properties.$referring_domain), '')
            ]) AS bucket
            FROM events
            WHERE event = '$pageview' AND {event_window}
        )
        GROUP BY dimension, value, country
        ORDER BY dimension, pageviews DESC, value, country
        LIMIT {BREAKDOWN_LIMIT}
    """)

    interactions = run_query(key, "Клики по элементам", f"""
        SELECT event AS event_name,
               multiIf(event = 'case_opened', toString(properties.case_id),
                       event = 'project_filter_changed', toString(properties.filter),
                       event IN ('skills_tab_changed', 'case_tab_changed'), toString(properties.tab),
                       event IN ('contact_clicked', 'contact_copy_clicked'), toString(properties.contact),
                       toString(properties.file_name)) AS item,
               toString(properties.case_id) AS case_id,
               toString(properties.case_title) AS case_title,
               toString(properties.tab_title) AS tab_title,
               count() AS clicks
        FROM events
        WHERE {event_window}
          AND event IN ('case_opened', 'project_filter_changed', 'skills_tab_changed',
                        'case_tab_changed', 'contact_clicked', 'contact_copy_clicked',
                        'resume_download_clicked')
        GROUP BY event_name, item, case_id, case_title, tab_title
        ORDER BY event_name, clicks DESC, case_id, item, case_title, tab_title
        LIMIT {BREAKDOWN_LIMIT}
    """)

    recordings = single_row(key, "Записи сессий", f"""
        SELECT count() AS recordings,
               if(count() = 0, NULL, round(avg(dateDiff('second', start_time, end_time)), 1))
                   AS avg_duration_seconds,
               if(count() = 0, NULL, round(avg(active_milliseconds) / 1000, 1))
                   AS avg_active_seconds,
               sum(click_count) AS recorded_clicks
        FROM session_replay_events
        WHERE start_time >= toDateTime({start}) AND start_time < toDateTime({end})
          AND is_deleted = 0
    """, ("recordings", "avg_duration_seconds", "avg_active_seconds", "recorded_clicks"))

    return {
        "project_id": PROJECT_ID,
        "days": days,
        "overview": overview,
        "pageview_breakdowns": breakdowns,
        "interaction_clicks": interactions,
        "session_recordings": recordings,
        "possibly_truncated": [
            name
            for name, rows in (
                ("pageview_breakdowns", breakdowns),
                ("interaction_clicks", interactions),
            )
            if len(rows) >= BREAKDOWN_LIMIT
        ],
    }


def positive_days(value):
    days = int(value)
    if days < 1:
        raise argparse.ArgumentTypeError("количество дней должно быть положительным")
    return days


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--days", type=positive_days, default=7, help="Дней до текущего времени (по умолчанию 7)")
    args = parser.parse_args()
    try:
        key = load_key()
        if not key:
            parser.error(f"задай {KEY_NAME} в окружении Codex или в локальном .env")
        if any(character.isspace() or not character.isascii() for character in key):
            raise ValueError(f"{KEY_NAME} содержит недопустимые символы.")
        report = fetch_report(key, args.days)
        output = json.dumps(report, ensure_ascii=False, indent=2, allow_nan=False)
    except (OSError, RuntimeError, ValueError, TypeError) as error:
        parser.exit(1, f"Ошибка выгрузки: {error}\n")
    print(output)


if __name__ == "__main__":
    main()
