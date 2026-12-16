/**
 * Tenant “Rent Score” (0–100) shown on matches and the landlord tenant profile.
 * The headline number comes from tenantRentScoreFromQuestionnaire: stored
 * overall_score when it is set, otherwise the pre-PR #2 four-dimension average.
 * Affordability still uses stated income, verified or not.
 */

import {
  computeRentScore,
  normalizeRentScoreDimension,
  type RentScoreDimensions,
} from '../../../shared/rentScore'
import { TENANT_SCORE_WEIGHTS } from './tenantScoring'

export {
  landlordTenantProfileRentScore,
  rentScoreFromQuestionnaireRow,
  tenantYourMatchesRentScore,
} from '../../../shared/rentScore'

export type TenantRentScoreDimensions = RentScoreDimensions

/** DB columns may be 0–10 or legacy 0–100. */
export function normalizeTenantQuestionnaireDimension(v: unknown): number {
  return normalizeRentScoreDimension(v)
}

export function dimensionsFromTenantQuestionnaireRow(row: {
  affordability_score?: unknown
  stability_score?: unknown
  payment_risk_score?: unknown
  lifestyle_score?: unknown
  space_fit_score?: unknown
}): TenantRentScoreDimensions {
  return {
    affordability: normalizeTenantQuestionnaireDimension(row.affordability_score),
    stability: normalizeTenantQuestionnaireDimension(row.stability_score),
    risk: normalizeTenantQuestionnaireDimension(row.payment_risk_score),
    lifestyle: normalizeTenantQuestionnaireDimension(row.lifestyle_score),
    policy: normalizeTenantQuestionnaireDimension(row.space_fit_score),
  }
}

export function computeTenantRentScoreFromDimensions(dimensions: TenantRentScoreDimensions): number {
  return computeRentScore(dimensions)
}

/**
 * Bar weights in the rent-score breakdown. `risk` is payment risk and `policy`
 * is space fit; both come from TENANT_SCORE_WEIGHTS, which the score formula uses.
 */
export const TENANT_RENT_SCORE_BREAKDOWN_WEIGHTS: Record<keyof TenantRentScoreDimensions, number> = {
  affordability: TENANT_SCORE_WEIGHTS.affordability,
  stability: TENANT_SCORE_WEIGHTS.stability,
  risk: TENANT_SCORE_WEIGHTS.paymentRisk,
  lifestyle: TENANT_SCORE_WEIGHTS.lifestyle,
  policy: TENANT_SCORE_WEIGHTS.spaceFit,
}

export const TENANT_RENT_SCORE_BREAKDOWN_ROWS: {
  key: keyof TenantRentScoreDimensions
  emoji: string
  label: string
}[] = [
  { key: 'affordability', emoji: '💰', label: 'Affordability' },
  { key: 'stability', emoji: '🏠', label: 'Stability' },
  { key: 'risk', emoji: '🛡️', label: 'Payment risk' },
  { key: 'lifestyle', emoji: '✨', label: 'Lifestyle' },
  { key: 'policy', emoji: '📋', label: 'Space fit' },
]

export function tenantRentScoreBreakdownContribution(
  key: keyof TenantRentScoreDimensions,
  score: number,
): number {
  const safe = Number.isFinite(score) ? Math.max(0, Math.min(10, score)) : 0
  return (safe / 10) * (TENANT_RENT_SCORE_BREAKDOWN_WEIGHTS[key] * 100)
}

export function tenantRentScoreBreakdownMax(key: keyof TenantRentScoreDimensions): number {
  return TENANT_RENT_SCORE_BREAKDOWN_WEIGHTS[key] * 100
}

export function formatTenantRentScoreContribution(value: number): string {
  const rounded = Math.round(value * 10) / 10
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1)
}
