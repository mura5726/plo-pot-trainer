import type { BlindLevel, Level, Scenario } from '../types'
import { BLIND_LEVELS } from '../constants'
import { formatChips } from './formatters'
import { calcOpenRaise, calc3Bet, calcPotAfterBetCall, calcPotRaise } from './potCalculations'

function randomBlind(): BlindLevel {
  return BLIND_LEVELS[Math.floor(Math.random() * BLIND_LEVELS.length)]
}

function randomBetMultiplier(): number {
  const multipliers = [0.25, 0.33, 0.5, 0.66, 0.75, 1.0]
  return multipliers[Math.floor(Math.random() * multipliers.length)]
}

function roundToNice(value: number): number {
  if (value <= 500) return Math.round(value / 50) * 50
  if (value <= 2000) return Math.round(value / 100) * 100
  if (value <= 10000) return Math.round(value / 500) * 500
  return Math.round(value / 1000) * 1000
}

function generateLevel1(blinds: BlindLevel): Scenario {
  const answer = calcOpenRaise(blinds)
  return {
    level: 1,
    blinds,
    question: `ブラインド ${formatChips(blinds.sb)}/${formatChips(blinds.bb)} でのポットサイズオープン額は？`,
    answer,
    hint: 'SB + 3×BB',
    details: [
      `SB: ${formatChips(blinds.sb)}`,
      `BB: ${formatChips(blinds.bb)}`,
      `計算: ${formatChips(blinds.sb)} + 3×${formatChips(blinds.bb)} = ${formatChips(answer)}`,
    ],
  }
}

function generateLevel2(blinds: BlindLevel): Scenario {
  const open = calcOpenRaise(blinds)
  const answer = calc3Bet(blinds)
  return {
    level: 2,
    blinds,
    question: `ブラインド ${formatChips(blinds.sb)}/${formatChips(blinds.bb)} でオープン${formatChips(open)}に対するポットサイズ3ベット額は？`,
    answer,
    hint: 'SB + BB + 3×Open',
    details: [
      `オープン額: ${formatChips(open)}`,
      `計算: ${formatChips(blinds.sb)} + ${formatChips(blinds.bb)} + 3×${formatChips(open)} = ${formatChips(answer)}`,
    ],
  }
}

function generateLevel3(blinds: BlindLevel): Scenario {
  const basePot = blinds.bb * (Math.floor(Math.random() * 4) + 3)
  const pot = roundToNice(basePot)
  const betRatio = randomBetMultiplier()
  const bet = roundToNice(pot * betRatio)
  const answer = calcPotAfterBetCall(pot, bet)
  return {
    level: 3,
    blinds,
    question: `ポット ${formatChips(pot)} に対して ${formatChips(bet)} のベットがコールされた。ターンのポットサイズは？`,
    answer,
    hint: 'Pot + 2×Bet',
    details: [
      `ポット: ${formatChips(pot)}`,
      `ベット: ${formatChips(bet)}`,
      `計算: ${formatChips(pot)} + 2×${formatChips(bet)} = ${formatChips(answer)}`,
    ],
  }
}

function generateLevel4(blinds: BlindLevel): Scenario {
  const basePot = blinds.bb * (Math.floor(Math.random() * 5) + 4)
  const pot = roundToNice(basePot)
  const betRatio = randomBetMultiplier()
  const bet = roundToNice(pot * betRatio)
  const answer = calcPotRaise(pot, bet)
  return {
    level: 4,
    blinds,
    question: `ポット ${formatChips(pot)} で相手が ${formatChips(bet)} をベット。ポットレイズの額は？`,
    answer,
    hint: 'Pot + 3×Bet',
    details: [
      `ポット(ベット前): ${formatChips(pot)}`,
      `相手のベット: ${formatChips(bet)}`,
      `計算: ${formatChips(pot)} + 3×${formatChips(bet)} = ${formatChips(answer)}`,
    ],
  }
}

function generateLevel5(blinds: BlindLevel): Scenario {
  const variant = Math.floor(Math.random() * 3)

  if (variant === 0) {
    // Preflop: open gets called heads-up. Flop comes, bet+call, what's turn pot?
    const open = calcOpenRaise(blinds)
    const preflopPot = blinds.sb + blinds.bb + 2 * open
    const flopBetRatio = randomBetMultiplier()
    const flopBet = roundToNice(preflopPot * flopBetRatio)
    const answer = calcPotAfterBetCall(preflopPot, flopBet)
    return {
      level: 5,
      blinds,
      question: `${formatChips(blinds.sb)}/${formatChips(blinds.bb)}。オープン${formatChips(open)}がコールされた。フロップで${formatChips(flopBet)}のベットにコール。ターンのポットは？`,
      answer,
      hint: 'プリフロップポット + 2×フロップベット',
      details: [
        `プリフロップポット: ${formatChips(blinds.sb)} + ${formatChips(blinds.bb)} + 2×${formatChips(open)} = ${formatChips(preflopPot)}`,
        `フロップベット: ${formatChips(flopBet)}`,
        `ターンポット: ${formatChips(preflopPot)} + 2×${formatChips(flopBet)} = ${formatChips(answer)}`,
      ],
    }
  } else if (variant === 1) {
    // Flop bet+call, then turn pot raise
    const basePot = blinds.bb * (Math.floor(Math.random() * 4) + 4)
    const flopPot = roundToNice(basePot)
    const flopBet = roundToNice(flopPot * randomBetMultiplier())
    const turnPot = calcPotAfterBetCall(flopPot, flopBet)
    const turnBet = roundToNice(turnPot * randomBetMultiplier())
    const answer = calcPotRaise(turnPot, turnBet)
    return {
      level: 5,
      blinds,
      question: `フロップ: ポット${formatChips(flopPot)}で${formatChips(flopBet)}ベット→コール。ターン: 相手が${formatChips(turnBet)}ベット。ポットレイズ額は？`,
      answer,
      hint: 'ターンポット + 3×ターンベット',
      details: [
        `フロップ後ポット: ${formatChips(flopPot)} + 2×${formatChips(flopBet)} = ${formatChips(turnPot)}`,
        `ターンベット: ${formatChips(turnBet)}`,
        `ポットレイズ: ${formatChips(turnPot)} + 3×${formatChips(turnBet)} = ${formatChips(answer)}`,
      ],
    }
  } else {
    // 3bet called heads-up, then flop pot raise
    const threeBet = calc3Bet(blinds)
    // 3bet called heads up: pot = 2 * threeBet + BB(dead)
    const preflopPot = 2 * threeBet + blinds.bb
    const flopBet = roundToNice(preflopPot * randomBetMultiplier())
    const answer = calcPotRaise(preflopPot, flopBet)
    return {
      level: 5,
      blinds,
      question: `${formatChips(blinds.sb)}/${formatChips(blinds.bb)}。3ベット${formatChips(threeBet)}がコールされた(BB fold)。フロップで相手が${formatChips(flopBet)}ベット。ポットレイズ額は？`,
      answer,
      hint: 'プリフロップポット + 3×フロップベット',
      details: [
        `プリフロップポット: 2×${formatChips(threeBet)} + ${formatChips(blinds.bb)}(dead) = ${formatChips(preflopPot)}`,
        `フロップベット: ${formatChips(flopBet)}`,
        `ポットレイズ: ${formatChips(preflopPot)} + 3×${formatChips(flopBet)} = ${formatChips(answer)}`,
      ],
    }
  }
}

const generators: Record<Level, (blinds: BlindLevel) => Scenario> = {
  1: generateLevel1,
  2: generateLevel2,
  3: generateLevel3,
  4: generateLevel4,
  5: generateLevel5,
}

export function generateScenario(level: Level): Scenario {
  const blinds = randomBlind()
  return generators[level](blinds)
}

export function generateSession(level: Level, count: number): Scenario[] {
  return Array.from({ length: count }, () => generateScenario(level))
}
