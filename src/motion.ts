export const spring = { type: 'spring' as const, stiffness: 380, damping: 30 }
export const press = { whileHover: { y: -2 }, whileTap: { scale: 0.96 } }
export const media = (name: string) =>
  import.meta.env.BASE_URL + 'media/' + name + '.webp'
