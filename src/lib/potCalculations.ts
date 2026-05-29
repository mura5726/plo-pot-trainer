import type { BlindLevel } from '../types'

/** Level 1: Pot-size open raise = SB + 3×BB */
export function calcOpenRaise(blinds: BlindLevel): number {
  return blinds.sb + 3 * blinds.bb
}

/** Level 2: Pot-size 3-bet vs open = SB + BB + 3×Open */
export function calc3Bet(blinds: BlindLevel): number {
  const open = calcOpenRaise(blinds)
  return blinds.sb + blinds.bb + 3 * open
}

/** Level 3: Pot after bet + call on flop. Returns new pot size. */
export function calcPotAfterBetCall(pot: number, bet: number): number {
  return pot + 2 * bet
}

/** Level 4: Pot-raise amount = Pot + 3×Bet (where Pot is before the bet) */
export function calcPotRaise(potBeforeBet: number, bet: number): number {
  // Pot raise = call + (pot_before_action + call)
  // pot_before_action = potBeforeBet + bet (opponent's bet is in pot)
  // call = bet
  // pot raise = bet + (potBeforeBet + bet + bet) = potBeforeBet + 3 * bet
  return potBeforeBet + 3 * bet
}
