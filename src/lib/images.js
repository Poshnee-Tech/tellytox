import manifest from '../content/images.json'

const base = import.meta.env.BASE_URL

export const imgUrl = (name, width) => {
  const { s } = manifest[name]
  return `${base}images/${name}-${s.find((w) => w >= width) ?? s.at(-1)}.webp`
}

export const imgSrcSet = (name) =>
  manifest[name].s.map((w) => `${base}images/${name}-${w}.webp ${w}w`).join(', ')
