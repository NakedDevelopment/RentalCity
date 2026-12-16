import assert from 'node:assert/strict'
import { test } from 'node:test'
import { TENANT_SCORE_WEIGHTS } from './tenantScoring'
import {
  TENANT_RENT_SCORE_BREAKDOWN_WEIGHTS,
  tenantRentScoreBreakdownMax,
} from './tenantRentScore'

test('rent score breakdown weights match the tenant score formula', () => {
  assert.deepEqual(TENANT_RENT_SCORE_BREAKDOWN_WEIGHTS, {
    affordability: TENANT_SCORE_WEIGHTS.affordability,
    stability: TENANT_SCORE_WEIGHTS.stability,
    risk: TENANT_SCORE_WEIGHTS.paymentRisk,
    lifestyle: TENANT_SCORE_WEIGHTS.lifestyle,
    policy: TENANT_SCORE_WEIGHTS.spaceFit,
  })

  assert.deepEqual(
    {
      affordability: tenantRentScoreBreakdownMax('affordability'),
      stability: tenantRentScoreBreakdownMax('stability'),
      risk: tenantRentScoreBreakdownMax('risk'),
      lifestyle: tenantRentScoreBreakdownMax('lifestyle'),
      policy: tenantRentScoreBreakdownMax('policy'),
    },
    { affordability: 35, stability: 25, risk: 25, lifestyle: 10, policy: 5 },
  )
})
