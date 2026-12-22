import {
  Car, HeartHandshake, Headset, PenLine, Search, Share2, ShieldCheck, Smartphone, Umbrella, UsersRound,
} from 'lucide-react'

const icons = {
  headset: Headset, users: UsersRound, heart: HeartHandshake, car: Car, umbrella: Umbrella,
  shield: ShieldCheck, pen: PenLine, share: Share2, search: Search, phone: Smartphone,
}

export default function Icon({ name, size = 22 }) {
  const Glyph = icons[name]
  return <Glyph size={size} strokeWidth={1.7} aria-hidden="true" />
}
