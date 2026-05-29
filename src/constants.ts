import type { BlindLevel, Level, LevelInfo } from './types'

export const BLIND_LEVELS: BlindLevel[] = [
  { sb: 100, bb: 200 },
  { sb: 150, bb: 300 },
  { sb: 200, bb: 400 },
  { sb: 300, bb: 600 },
  { sb: 400, bb: 800 },
  { sb: 500, bb: 1000 },
  { sb: 600, bb: 1200 },
  { sb: 800, bb: 1600 },
  { sb: 1000, bb: 2000 },
  { sb: 1500, bb: 3000 },
  { sb: 2000, bb: 4000 },
  { sb: 3000, bb: 6000 },
  { sb: 5000, bb: 10000 },
  { sb: 10000, bb: 20000 },
  { sb: 15000, bb: 30000 },
]

export const LEVEL_INFO: LevelInfo[] = [
  { level: 1, name: 'オープンレイズ', description: 'ポットサイズのオープン額を計算' },
  { level: 2, name: '3ベット', description: 'ポットサイズの3ベット額を計算' },
  { level: 3, name: 'フロップポット', description: 'ベット+コール後のポットサイズ' },
  { level: 4, name: 'ポットレイズ', description: 'ベットに対するポットレイズ額' },
  { level: 5, name: 'マルチストリート', description: '複数ストリートの複合問題' },
]

export const QUESTIONS_PER_SESSION = 10

export const STATS_STORAGE_KEY = 'plo-pot-trainer-stats'

export const ALL_LEVELS: Level[] = [1, 2, 3, 4, 5]
