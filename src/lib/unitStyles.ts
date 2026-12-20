import type { UnitColor } from '../types'

interface UnitStyle {
  icon: string
  chip: string
  soft: string
  bar: string
}

export const UNIT_STYLES: Record<UnitColor, UnitStyle> = {
  grape: {
    icon: 'border-grape-200 bg-grape-100',
    chip: 'bg-grape-100 text-grape-700',
    soft: 'bg-grape-50',
    bar: 'bg-grape-500',
  },
  sun: {
    icon: 'border-sun-200 bg-sun-100',
    chip: 'bg-sun-100 text-sun-600',
    soft: 'bg-sun-50',
    bar: 'bg-sun-400',
  },
  mint: {
    icon: 'border-mint-200 bg-mint-100',
    chip: 'bg-mint-100 text-mint-700',
    soft: 'bg-mint-50',
    bar: 'bg-mint-400',
  },
  coral: {
    icon: 'border-coral-200 bg-coral-100',
    chip: 'bg-coral-100 text-coral-600',
    soft: 'bg-coral-50',
    bar: 'bg-coral-400',
  },
  sky: {
    icon: 'border-sky-200 bg-sky-100',
    chip: 'bg-sky-100 text-sky-600',
    soft: 'bg-sky-50',
    bar: 'bg-sky-400',
  },
}
