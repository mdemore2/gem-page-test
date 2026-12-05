import { config } from '@tamagui/config/v3'
import { createTamagui } from 'tamagui'

export const tamaguiConfig = createTamagui({
  ...config,
  themes: {
    ...config.themes,
    dark: {
      ...config.themes.dark,
      background: '#070b14',
      backgroundHover: '#0f172a',
      backgroundPress: '#1e293b',
      borderColor: '#1e293b',
      color: '#e2e8f0',
      colorSubtitle: '#94a3b8',
      accent: '#38bdf8',
    },
  },
})

export default tamaguiConfig

export type AppTamaguiConfig = typeof tamaguiConfig

declare module 'tamagui' {
  interface TamaguiCustomConfig extends AppTamaguiConfig {}
}
