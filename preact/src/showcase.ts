import ridgeline from './assets/ridgeline.png'

export type Design = {
  id: string
  title: string
  description: string
  image: string
  rating: number
}

export const designs: Design[] = [
  {
    id: 'ridgeline',
    title: 'Ridgeline',
    description: 'A Hyprland-inspired, onyx-themed website concept design.',
    image: ridgeline,
    rating: 0,
  },
]