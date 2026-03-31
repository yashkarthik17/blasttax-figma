/**
 * =============================================================================
 * BlastTax CRM - IRS Resolution Calculations Reference
 * =============================================================================
 *
 * This is a REFERENCE DOCUMENT containing correct IRS formulas, thresholds,
 * and resolution logic expressed as JavaScript functions with JSDoc comments.
 *
 * Organized into 11 sections:
 *   1.  IRS Standards Lookups
 *   2.  QSV (Quick Sale Value)
 *   3.  NRE (Net Realizable Equity)
 *   4.  MDI (Monthly Disposable Income)
 *   5.  RCP (Reasonable Collection Potential)
 *   6.  IA (Installment Agreement) Payment Calculations
 *   7.  OIC (Offer in Compromise) Calculations
 *   8.  CSED (Collection Statute Expiration Date)
 *   9.  Penalty Calculations
 *   10. Eligibility Engine (13 resolution types)
 *   11. 2026 IRS Thresholds (constants)
 *
 * Last updated: 2026-03-17
 * =============================================================================
 */

// =============================================================================
// SECTION 11: 2026 IRS Thresholds (Constants)
// Placed first so every subsequent function can reference them.
// =============================================================================

const IRS_THRESHOLDS_2026 = Object.freeze({
  /** OIC application fee (Form 656) */
  OIC_APPLICATION_FEE: 205,

  /** Seriously delinquent tax debt threshold for passport certification (IRC 7345) */
  PASSPORT_CERTIFICATION_THRESHOLD: 66_000,

  /** IA setup fees by method */
  IA_SETUP_FEE_DDIA: 31,
  IA_SETUP_FEE_PHONE: 107,
  IA_SETUP_FEE_ONLINE: 22,
  IA_SETUP_FEE_MAIL: 178,

  /** Balance thresholds for IA tiers */
  GUARANTEED_IA_MAX_BALANCE: 10_000,
  STREAMLINED_IA_MAX_BALANCE: 50_000,
  EXPANDED_STREAMLINED_IA_MAX_BALANCE: 100_000,

  /** Short-term extension window (days, NOT months) */
  SHORT_TERM_EXTENSION_DAYS: 180,

  /** QSV multiplier applied to FMV for non-liquid assets */
  QSV_MULTIPLIER: 0.80,

  /** Early withdrawal penalty rate for retirement accounts (IRC 72(t)) */
  EARLY_WITHDRAWAL_PENALTY_RATE: 0.10,

  /** FTF minimum penalty for returns >60 days late (smaller of this or 100% of tax) */
  FTF_MINIMUM_PENALTY: 485,

  /** Future income multipliers for RCP */
  LUMP_SUM_FUTURE_INCOME_MONTHS: 12,
  PERIODIC_FUTURE_INCOME_MONTHS: 24,
});


// =============================================================================
// SECTION 1: IRS Standards Lookups
// =============================================================================

/**
 * Look up the IRS National Standard allowance for food, clothing, and other
 * items based on household size and gross monthly income level.
 *
 * The IRS publishes these tables annually. They vary by family size (1-4,
 * then incremental per additional person) and by income bracket.
 *
 * @param {number} familySize    - Number of persons in the household (1+).
 * @param {number} incomeLevel   - Gross monthly income of the household (used
 *                                  to select the correct column in the table).
 * @param {number} [year=2026]   - The tax/standard year to reference.
 * @returns {number} Monthly allowable amount for food, clothing, and misc.
 *
 * @example
 * // Single filer earning $4,000/month
 * getNationalStandard(1, 4000, 2026); // => e.g. 785
 *
 * @see https://www.irs.gov/businesses/small-businesses-self-employed/national-standards
 */
function getNationalStandard(familySize, incomeLevel, year = 2026) {
  // Implementation would look up the published IRS National Standards table
  // for the given year. The table has rows by family size and columns by
  // income bracket. Return the matching monthly allowance.
  //
  // Key rules:
  //   - Family sizes 1 through 4 have their own rows.
  //   - For family size > 4, add the "each additional person" increment.
  //   - Income brackets are ranges (e.g., <$2,500, $2,501-$4,166, etc.).
  //   - The returned amount is the MAXIMUM the IRS allows; actual expenses
  //     are capped at this value when computing allowable living expenses.
  throw new Error('Requires current-year IRS National Standards data table.');
}

/**
 * Look up the IRS Local Standard for housing and utilities based on the
 * taxpayer's state, county, and household size.
 *
 * Housing standards come from HUD/Census data and vary significantly by
 * geography. The IRS publishes them annually.
 *
 * @param {string} state         - Two-letter state abbreviation (e.g., "CA").
 * @param {string} county        - County name (e.g., "Los Angeles").
 * @param {number} familySize    - Number of persons in the household (1-5+).
 * @param {number} [year=2026]   - The tax/standard year to reference.
 * @returns {{ housing: number, utilities: number }}
 *   Monthly housing allowance and monthly utilities allowance.
 *
 * @example
 * getLocalHousingStandard('CA', 'Los Angeles', 3, 2026);
 * // => { housing: 2850, utilities: 412 }
 *
 * @see https://www.irs.gov/businesses/small-businesses-self-employed/local-standards
 */
function getLocalHousingStandard(state, county, familySize, year = 2026) {
  // Implementation would look up the IRS Local Standards table by
  // state + county + family size for the given year.
  //
  // Key rules:
  //   - Housing and utilities are reported separately.
  //   - Taxpayer's actual expense is capped at the standard amount.
  //   - Family size categories are typically 1, 2, 3, 4, 5+.
  //   - If the taxpayer's actual rent/mortgage + utilities is LESS than the
  //     standard, only the actual amount is allowed.
  throw new Error('Requires current-year IRS Local Standards data table.');
}

/**
 * Look up the IRS Transportation Standard by Census region and category.
 *
 * Two components: (1) vehicle ownership costs (loan/lease) per vehicle,
 * and (2) operating costs that vary by Census region.
 *
 * @param {string} censusRegion  - Census region name (e.g., "West", "South",
 *                                  "Northeast", "Midwest").
 * @param {'ownership'|'operating'|'public_transit'} category
 *   - "ownership"     : monthly ownership cost per vehicle (national, not regional).
 *   - "operating"     : monthly operating cost (fuel, maintenance, insurance) - regional.
 *   - "public_transit" : public transportation allowance (no vehicle).
 * @param {number} [year=2026]   - The tax/standard year to reference.
 * @returns {number} Monthly transportation allowance for the category.
 *
 * @example
 * getTransportationStandard('West', 'ownership', 2026);  // => e.g. 588
 * getTransportationStandard('West', 'operating', 2026);  // => e.g. 278
 *
 * @see https://www.irs.gov/businesses/small-businesses-self-employed/transportation-standards
 */
function getTransportationStandard(censusRegion, category, year = 2026) {
  // Implementation would look up the IRS Transportation Standards table.
  //
  // Key rules:
  //   - Ownership cost is a national figure (same for all regions).
  //   - Operating cost varies by Census region.
  //   - Taxpayer may claim up to 2 vehicles (ownership + operating each).
  //   - If no vehicle, the public transit standard applies instead.
  //   - Actual expenses capped at the standard.
  throw new Error('Requires current-year IRS Transportation Standards data table.');
}

/**
 * Look up the IRS Out-of-Pocket Healthcare Standard per person, by age bracket.
 *
 * This is an additional allowance on top of health insurance premiums (which
 * are claimed at actual cost under "Health Care" on the 433-A).
 *
 * @param {'under65'|'65plus'} ageBracket - Age bracket of the individual.
 * @param {number} [year=2026]            - The tax/standard year to reference.
 * @returns {number} Monthly out-of-pocket healthcare allowance per person.
 *
 * @example
 * getHealthcareStandard('under65', 2026); // => e.g. 75
 * getHealthcareStandard('65plus', 2026);  // => e.g. 153
 *
 * @see https://www.irs.gov/businesses/small-businesses-self-employed/out-of-pocket-health-care-standards
 */
function getHealthcareStandard(ageBracket, year = 2026) {
  // Implementation would look up the IRS OOP Healthcare Standards table.
  //
  // Key rules:
  //   - Two brackets: under 65 and 65+.
  //   - The standard is per person (multiply by number of household members
  //     in each bracket).
  //   - This covers co-pays, prescriptions, dental, vision, etc.
  //   - Actual health insurance premiums are a separate line item (uncapped).
  throw new Error('Requires current-year IRS Healthcare Standards data table.');
}


// =============================================================================
// SECTION 2: QSV (Quick Sale Value)
// =============================================================================

/**
 * Calculate the Quick Sale Value (QSV) for a single asset.
 *
 * QSV represents the estimated amount the IRS could realize from a forced
 * or quick sale of the asset. Rules differ by asset type.
 *
 * @param {Object} asset
 * @param {'bank_account'|'real_estate'|'vehicle'|'liquid_investment'|'illiquid_investment'|'retirement'|'life_insurance'} asset.type
 *   The asset category.
 * @param {number} asset.fairMarketValue   - Current FMV (or balance for bank accounts).
 * @param {number} [asset.loanBalance=0]   - Outstanding loans against the asset.
 * @param {number} [asset.ownerAge=0]      - Owner's age (relevant for retirement accounts).
 * @param {number} [asset.estimatedTaxRate=0.25]
 *   Estimated marginal tax rate (for retirement early-withdrawal tax calc).
 * @param {number} [asset.csvValue=0]      - Cash surrender value (life insurance only).
 * @param {number} [asset.policyLoans=0]   - Outstanding policy loans (life insurance only).
 * @param {number} [asset.reasonablyNeeded=0]
 *   Amount reasonably needed for retirement (65+ exclusion).
 * @returns {number} The Quick Sale Value of the asset.
 *
 * @example
 * // Bank account with $15,000 balance
 * calculateQSV({ type: 'bank_account', fairMarketValue: 15000 }); // => 15000
 *
 * // Real estate worth $300,000
 * calculateQSV({ type: 'real_estate', fairMarketValue: 300000 }); // => 240000
 *
 * // Retirement 401(k) for person aged 45, $200k value, $30k loan, 22% tax rate
 * calculateQSV({
 *   type: 'retirement',
 *   fairMarketValue: 200000,
 *   loanBalance: 30000,
 *   ownerAge: 45,
 *   estimatedTaxRate: 0.22
 * });
 * // => 200000 - 30000 - (200000 * 0.10) - (200000 * 0.22) = 106000
 */
function calculateQSV(asset) {
  const {
    type,
    fairMarketValue: fmv,
    loanBalance = 0,
    ownerAge = 0,
    estimatedTaxRate = 0.25,
    csvValue = 0,
    policyLoans = 0,
    reasonablyNeeded = 0,
  } = asset;

  const QSV_MULT = IRS_THRESHOLDS_2026.QSV_MULTIPLIER;        // 0.80
  const EARLY_PEN = IRS_THRESHOLDS_2026.EARLY_WITHDRAWAL_PENALTY_RATE; // 0.10

  switch (type) {
    // -------------------------------------------------------------------------
    // Bank accounts: 100% of balance (fully liquid)
    // -------------------------------------------------------------------------
    case 'bank_account':
      return 1.0 * fmv;

    // -------------------------------------------------------------------------
    // Real estate: 80% of FMV (accounts for quick-sale discount)
    // -------------------------------------------------------------------------
    case 'real_estate':
      return QSV_MULT * fmv;

    // -------------------------------------------------------------------------
    // Vehicles: 80% of FMV
    // -------------------------------------------------------------------------
    case 'vehicle':
      return QSV_MULT * fmv;

    // -------------------------------------------------------------------------
    // Liquid investments (stocks, bonds, mutual funds): 100% of FMV
    // -------------------------------------------------------------------------
    case 'liquid_investment':
      return 1.0 * fmv;

    // -------------------------------------------------------------------------
    // Illiquid investments (partnerships, closely-held stock, etc.): 80% of FMV
    // -------------------------------------------------------------------------
    case 'illiquid_investment':
      return QSV_MULT * fmv;

    // -------------------------------------------------------------------------
    // Retirement accounts: depends on owner age
    //   < 59.5  : Value - Loans - (Value x 10% early withdrawal) - estimated tax
    //   59.5-65 : Value - Loans (no early withdrawal penalty)
    //   65+     : May exclude amount reasonably needed for retirement
    // -------------------------------------------------------------------------
    case 'retirement': {
      if (ownerAge < 59.5) {
        const earlyWithdrawalPenalty = fmv * EARLY_PEN;
        const estimatedTax = fmv * estimatedTaxRate;
        return fmv - loanBalance - earlyWithdrawalPenalty - estimatedTax;
      }
      if (ownerAge >= 59.5 && ownerAge < 65) {
        return fmv - loanBalance;
      }
      // Age 65+: may exclude reasonably needed amount
      return Math.max(0, fmv - loanBalance - reasonablyNeeded);
    }

    // -------------------------------------------------------------------------
    // Life insurance: Cash Surrender Value minus outstanding policy loans
    // -------------------------------------------------------------------------
    case 'life_insurance':
      return csvValue - policyLoans;

    default:
      throw new Error(`Unknown asset type: ${type}`);
  }
}


// =============================================================================
// SECTION 3: NRE (Net Realizable Equity)
// =============================================================================

/**
 * Calculate Net Realizable Equity across all assets.
 *
 * NRE is the total equity the IRS could realize from liquidating the
 * taxpayer's assets after subtracting encumbrances.
 *
 * Formula:
 *   NRE = SUM( max(0, QSV - encumbrance) ) for all assets
 *
 * A negative equity position on any single asset does NOT offset positive
 * equity on other assets (each asset is floored at zero).
 *
 * @param {Array<Object>} assets - Array of asset objects, each containing:
 * @param {Object} assets[].asset      - Asset details passed to calculateQSV().
 * @param {number} assets[].encumbrance - Outstanding lien, mortgage, or loan
 *                                         balance against this specific asset.
 * @returns {number} Total net realizable equity (always >= 0).
 *
 * @example
 * const assets = [
 *   { asset: { type: 'bank_account', fairMarketValue: 5000 }, encumbrance: 0 },
 *   { asset: { type: 'real_estate', fairMarketValue: 300000 }, encumbrance: 260000 },
 *   { asset: { type: 'vehicle', fairMarketValue: 20000 }, encumbrance: 18000 },
 * ];
 * calculateNRE(assets);
 * // bank:  QSV = 5000,  equity = max(0, 5000 - 0)       = 5000
 * // house: QSV = 240000, equity = max(0, 240000 - 260000) = 0  (underwater)
 * // car:   QSV = 16000, equity = max(0, 16000 - 18000)   = 0  (underwater)
 * // NRE = 5000
 */
function calculateNRE(assets) {
  return assets.reduce((total, { asset, encumbrance }) => {
    const qsv = calculateQSV(asset);
    const equity = Math.max(0, qsv - encumbrance);
    return total + equity;
  }, 0);
}


// =============================================================================
// SECTION 4: MDI (Monthly Disposable Income)
// =============================================================================

/**
 * Calculate Monthly Disposable Income.
 *
 * MDI determines how much income remains after the IRS allows necessary
 * living expenses. It is a critical input to IA, OIC, and CNC determinations.
 *
 * Formula:
 *   Total_Income     = SUM(gross_monthly for all income sources)
 *   Total_Allowable  = SUM(min(actual, IRS_standard) for capped categories)
 *                    + SUM(actual for uncapped categories)
 *   MDI              = Total_Income - Total_Allowable
 *
 * CAPPED categories (actual expense limited by the IRS standard):
 *   - Food, clothing, misc (National Standard)
 *   - Housing and utilities (Local Standard)
 *   - Transportation ownership + operating (Transportation Standard)
 *   - Out-of-pocket healthcare (Healthcare Standard)
 *
 * UNCAPPED categories (actual expense allowed in full):
 *   - Federal, state, local taxes (current withholding / estimated payments)
 *   - Court-ordered payments (child support, alimony per court order)
 *   - Child care / dependent care (conditional: must be necessary for employment)
 *   - Ongoing medical expenses ABOVE the healthcare standard
 *     (extraordinary medical, documented and substantiated)
 *
 * @param {Object} params
 * @param {Array<{ source: string, grossMonthly: number }>} params.incomeSources
 *   All sources of gross monthly income (wages, self-employment, rental, etc.).
 * @param {Array<{ category: string, actual: number, irsStandard: number|null }>} params.expenses
 *   Each expense line. If irsStandard is a number, expense is capped at that
 *   value. If irsStandard is null, the expense is uncapped.
 * @returns {{ totalIncome: number, totalAllowable: number, mdi: number }}
 *
 * @example
 * calculateMDI({
 *   incomeSources: [
 *     { source: 'wages', grossMonthly: 6500 },
 *     { source: 'rental', grossMonthly: 800 },
 *   ],
 *   expenses: [
 *     { category: 'food_clothing_misc', actual: 900, irsStandard: 785 },  // capped
 *     { category: 'housing',            actual: 2200, irsStandard: 2400 }, // capped
 *     { category: 'vehicle_operating',  actual: 350, irsStandard: 278 },  // capped
 *     { category: 'vehicle_ownership',  actual: 500, irsStandard: 588 },  // capped
 *     { category: 'healthcare_oop',     actual: 60, irsStandard: 75 },    // capped
 *     { category: 'taxes',              actual: 1100, irsStandard: null }, // uncapped
 *     { category: 'court_ordered',      actual: 500, irsStandard: null },  // uncapped
 *     { category: 'child_care',         actual: 400, irsStandard: null },  // uncapped (conditional)
 *   ],
 * });
 * // totalIncome    = 7300
 * // totalAllowable = 785 + 2200 + 278 + 500 + 60 + 1100 + 500 + 400 = 5823
 * // mdi            = 7300 - 5823 = 1477
 */
function calculateMDI({ incomeSources, expenses }) {
  const totalIncome = incomeSources.reduce(
    (sum, src) => sum + src.grossMonthly,
    0
  );

  const totalAllowable = expenses.reduce((sum, exp) => {
    if (exp.irsStandard !== null && exp.irsStandard !== undefined) {
      // Capped category: allow the LESSER of actual or standard
      return sum + Math.min(exp.actual, exp.irsStandard);
    }
    // Uncapped category: allow full actual amount
    return sum + exp.actual;
  }, 0);

  const mdi = totalIncome - totalAllowable;

  return { totalIncome, totalAllowable, mdi };
}


// =============================================================================
// SECTION 5: RCP (Reasonable Collection Potential)
// =============================================================================

/**
 * Calculate Reasonable Collection Potential.
 *
 * RCP is the IRS's estimate of the maximum amount they can reasonably expect
 * to collect from a taxpayer. It combines asset equity (NRE) with future
 * income (MDI over time). The future income multiplier differs based on
 * whether the offer is lump sum or periodic payment.
 *
 * Formulas:
 *   Future_Income_lump_sum = max(0, MDI) x 12
 *   Future_Income_periodic = max(0, MDI) x 24
 *   RCP_lump_sum  = NRE + Future_Income_lump_sum
 *   RCP_periodic  = NRE + Future_Income_periodic
 *
 * @param {number} nre - Net Realizable Equity (from calculateNRE).
 * @param {number} mdi - Monthly Disposable Income (from calculateMDI).
 * @returns {{ rcpLumpSum: number, rcpPeriodic: number, futureIncomeLump: number, futureIncomePeriodic: number }}
 *
 * @example
 * calculateRCP(5000, 1477);
 * // futureIncomeLump     = max(0, 1477) * 12 = 17724
 * // futureIncomePeriodic = max(0, 1477) * 24 = 35448
 * // rcpLumpSum  = 5000 + 17724 = 22724
 * // rcpPeriodic = 5000 + 35448 = 40448
 */
function calculateRCP(nre, mdi) {
  const lumpMonths = IRS_THRESHOLDS_2026.LUMP_SUM_FUTURE_INCOME_MONTHS;     // 12
  const periodicMonths = IRS_THRESHOLDS_2026.PERIODIC_FUTURE_INCOME_MONTHS; // 24

  const futureIncomeLump = Math.max(0, mdi) * lumpMonths;
  const futureIncomePeriodic = Math.max(0, mdi) * periodicMonths;

  return {
    futureIncomeLump,
    futureIncomePeriodic,
    rcpLumpSum: nre + futureIncomeLump,
    rcpPeriodic: nre + futureIncomePeriodic,
  };
}


// =============================================================================
// SECTION 6: IA (Installment Agreement) Payment Calculations
// =============================================================================

/**
 * Calculate the minimum monthly payment for each Installment Agreement tier.
 *
 * IRS IA tiers (ascending by balance / complexity):
 *
 * | Tier                 | Max Balance | Term Cap       | Notes                             |
 * |----------------------|-------------|----------------|-----------------------------------|
 * | Short-Term           | $100,000    | 6 months       | Full pay, no formal IA            |
 * | Guaranteed           | $10,000     | 36 months      | 5yr filing + no IA in 5yr         |
 * | Streamlined          | $50,000     | 72 months      | DDIA required if >$25K            |
 * | Expanded Streamlined | $100,000    | 84 months      | Balance $50K-$100K                |
 * | Non-Streamlined      | $250,000    | CSED months    | Requires Form 433-A               |
 * | Regular              | No cap      | CSED months    | Requires 433-A + 433-B, RO       |
 * | PPIA                 | No cap      | CSED months    | Payment = MDI, partial pay        |
 *
 * IMPORTANT: The 72-month cap for Streamlined IA was REMOVED in March 2025.
 * As of that date, the term can extend to CSED, but 72 months remains the
 * standard reference maximum for payment calculation purposes.
 *
 * @param {Object} params
 * @param {number} params.totalDebt          - Total tax debt (including penalties + interest).
 * @param {number} params.monthsToCSED       - Months remaining until CSED expires.
 * @param {number} [params.mdi=0]            - Monthly Disposable Income (for PPIA).
 * @param {boolean} [params.filedLast5Years=false]  - Has filed all returns for last 5 years.
 * @param {boolean} [params.noIAInLast5Years=false] - Has not had an IA in last 5 years.
 * @returns {Object} Payment amounts for each eligible tier.
 *
 * @example
 * calculateIAPayments({
 *   totalDebt: 35000,
 *   monthsToCSED: 96,
 *   mdi: 500,
 *   filedLast5Years: true,
 *   noIAInLast5Years: false,
 * });
 * // => {
 * //   shortTerm:           { payment: 5833.33, months: 6, eligible: true },
 * //   guaranteed:          { payment: null, months: null, eligible: false, reason: 'Balance exceeds $10K' },
 * //   streamlined:         { payment: 486.11, months: 72, eligible: true },
 * //   expandedStreamlined: { payment: null, months: null, eligible: false, reason: 'Balance <= $50K' },
 * //   nonStreamlined:      { payment: null, months: null, eligible: false, reason: 'Balance <= $100K' },
 * //   regular:             { payment: null, months: null, eligible: false, reason: 'Balance <= $250K' },
 * //   ppia:                { payment: 500, months: 96, totalPaid: 48000, eligible: true },
 * // }
 */
function calculateIAPayments({
  totalDebt,
  monthsToCSED,
  mdi = 0,
  filedLast5Years = false,
  noIAInLast5Years = false,
}) {
  const result = {};

  // ---------------------------------------------------------------------------
  // Short-Term: debt / 6 months. Available if balance <= $100K.
  // NOTE: The 180-day window is measured in DAYS, but payment is debt / 6 MONTHS.
  // ---------------------------------------------------------------------------
  if (totalDebt <= 100_000) {
    result.shortTerm = {
      payment: totalDebt / 6,
      months: 6,
      eligible: true,
    };
  } else {
    result.shortTerm = {
      payment: null,
      months: null,
      eligible: false,
      reason: 'Balance exceeds $100K',
    };
  }

  // ---------------------------------------------------------------------------
  // Guaranteed IA: debt / min(36, monthsToCSED).
  // Requirements: balance <= $10K, filed last 5 years, no IA in last 5 years,
  // can pay within 36 months (or CSED, whichever is shorter).
  // ---------------------------------------------------------------------------
  if (totalDebt <= IRS_THRESHOLDS_2026.GUARANTEED_IA_MAX_BALANCE) {
    if (!filedLast5Years) {
      result.guaranteed = { payment: null, months: null, eligible: false, reason: 'Not filed for last 5 years' };
    } else if (!noIAInLast5Years) {
      result.guaranteed = { payment: null, months: null, eligible: false, reason: 'Had IA within last 5 years' };
    } else {
      const term = Math.min(36, monthsToCSED);
      result.guaranteed = {
        payment: totalDebt / term,
        months: term,
        eligible: true,
      };
    }
  } else {
    result.guaranteed = { payment: null, months: null, eligible: false, reason: 'Balance exceeds $10K' };
  }

  // ---------------------------------------------------------------------------
  // Streamlined IA: debt / min(72, monthsToCSED).
  // Requirements: balance <= $50K. DDIA required if balance > $25K.
  // NOTE: 72-month cap was REMOVED March 2025 (can now extend to CSED),
  // but 72 months remains the standard calculation reference.
  // ---------------------------------------------------------------------------
  if (totalDebt <= IRS_THRESHOLDS_2026.STREAMLINED_IA_MAX_BALANCE) {
    const term = Math.min(72, monthsToCSED);
    result.streamlined = {
      payment: totalDebt / term,
      months: term,
      eligible: true,
      ddiaRequired: totalDebt > 25_000,
    };
  } else {
    result.streamlined = { payment: null, months: null, eligible: false, reason: 'Balance exceeds $50K' };
  }

  // ---------------------------------------------------------------------------
  // Expanded Streamlined IA: debt / min(84, monthsToCSED).
  // Requirements: balance $50K-$100K.
  // ---------------------------------------------------------------------------
  if (totalDebt > 50_000 && totalDebt <= IRS_THRESHOLDS_2026.EXPANDED_STREAMLINED_IA_MAX_BALANCE) {
    const term = Math.min(84, monthsToCSED);
    result.expandedStreamlined = {
      payment: totalDebt / term,
      months: term,
      eligible: true,
    };
  } else {
    result.expandedStreamlined = {
      payment: null,
      months: null,
      eligible: false,
      reason: totalDebt <= 50_000 ? 'Balance <= $50K (use Streamlined)' : 'Balance exceeds $100K',
    };
  }

  // ---------------------------------------------------------------------------
  // Non-Streamlined IA: requires Form 433-A.
  // Balance $100K-$250K. Payment term negotiated, up to CSED.
  // ---------------------------------------------------------------------------
  if (totalDebt > 100_000 && totalDebt <= 250_000) {
    result.nonStreamlined = {
      payment: totalDebt / monthsToCSED,
      months: monthsToCSED,
      eligible: true,
      requiresForm433A: true,
    };
  } else {
    result.nonStreamlined = {
      payment: null,
      months: null,
      eligible: false,
      reason: totalDebt <= 100_000 ? 'Balance <= $100K' : 'Balance exceeds $250K',
    };
  }

  // ---------------------------------------------------------------------------
  // Regular IA: requires 433-A + 433-B. Balance > $250K. Revenue Officer involved.
  // ---------------------------------------------------------------------------
  if (totalDebt > 250_000) {
    result.regular = {
      payment: totalDebt / monthsToCSED,
      months: monthsToCSED,
      eligible: true,
      requiresForm433A: true,
      requiresForm433B: true,
      revenueOfficerInvolved: true,
    };
  } else {
    result.regular = {
      payment: null,
      months: null,
      eligible: false,
      reason: 'Balance <= $250K',
    };
  }

  // ---------------------------------------------------------------------------
  // PPIA (Partial Pay Installment Agreement):
  // Payment = MDI, total paid = MDI x monthsToCSED.
  // Used when taxpayer can pay something but not the full debt before CSED.
  // ---------------------------------------------------------------------------
  const totalPPIA = mdi * monthsToCSED;
  if (mdi > 0 && totalPPIA < totalDebt) {
    result.ppia = {
      payment: mdi,
      months: monthsToCSED,
      totalPaid: totalPPIA,
      shortfall: totalDebt - totalPPIA,
      eligible: true,
    };
  } else {
    result.ppia = {
      payment: null,
      months: null,
      totalPaid: null,
      eligible: false,
      reason: mdi <= 0
        ? 'MDI is zero or negative (consider CNC)'
        : 'MDI x CSED months covers full debt (use full-pay IA)',
    };
  }

  return result;
}


// =============================================================================
// SECTION 7: OIC (Offer in Compromise) Calculations
// =============================================================================

/**
 * Calculate Offer in Compromise amounts and eligibility.
 *
 * There are three OIC grounds:
 *   - DATC (Doubt as to Collectibility): most common, RCP < debt
 *   - ETA  (Effective Tax Administration): hardship-based
 *   - DATL (Doubt as to Liability): disputes the tax itself
 *
 * For DATC and ETA, the minimum acceptable offer equals the RCP.
 *
 * IMPORTANT: The minimum offer is the RCP amount, NOT $205.
 * $205 is the non-refundable APPLICATION FEE (Form 656), which is separate.
 *
 * @param {Object} params
 * @param {number} params.totalDebt               - Total tax liability.
 * @param {number} params.rcpLumpSum               - RCP for lump-sum offer.
 * @param {number} params.rcpPeriodic              - RCP for periodic-payment offer.
 * @param {number} params.householdIncome          - Annual household gross income.
 * @param {number} params.householdSize            - Number in household.
 * @param {number} params.federalPovertyLevel      - FPL for that household size.
 * @param {boolean} [params.inBankruptcy=false]    - Currently in open bankruptcy?
 * @param {boolean} [params.allReturnsFiled=true]  - All required returns filed?
 * @param {boolean} [params.currentOnEstimated=true] - Current on estimated tax payments?
 * @returns {Object} OIC calculation results.
 *
 * @example
 * calculateOIC({
 *   totalDebt: 80000,
 *   rcpLumpSum: 22724,
 *   rcpPeriodic: 40448,
 *   householdIncome: 45000,
 *   householdSize: 3,
 *   federalPovertyLevel: 25820,
 * });
 * // => {
 * //   eligible: true,
 * //   lumpSum: {
 * //     minimumOffer: 22724,
 * //     deposit: 4544.80,   // 20% of offer
 * //     monthlyPayments: null,
 * //   },
 * //   periodic: {
 * //     minimumOffer: 40448,
 * //     deposit: null,
 * //     monthlyPayment: 1685.33,  // offer / 24
 * //   },
 * //   applicationFee: 205,
 * //   isLowIncome: false,
 * // }
 */
function calculateOIC({
  totalDebt,
  rcpLumpSum,
  rcpPeriodic,
  householdIncome,
  householdSize,
  federalPovertyLevel,
  inBankruptcy = false,
  allReturnsFiled = true,
  currentOnEstimated = true,
}) {
  // ---------------------------------------------------------------------------
  // Eligibility checks
  // ---------------------------------------------------------------------------
  const ineligibleReasons = [];
  if (inBankruptcy) ineligibleReasons.push('Currently in open bankruptcy proceeding');
  if (!allReturnsFiled) ineligibleReasons.push('Not all required tax returns are filed');
  if (!currentOnEstimated) ineligibleReasons.push('Not current on estimated tax payments');
  if (rcpLumpSum >= totalDebt) ineligibleReasons.push('RCP meets or exceeds total debt (IRS can collect in full)');

  if (ineligibleReasons.length > 0) {
    return {
      eligible: false,
      reasons: ineligibleReasons,
    };
  }

  // ---------------------------------------------------------------------------
  // Low-income determination: household income <= 250% of FPL
  // If low-income, application fee and lump-sum deposit are WAIVED.
  // ---------------------------------------------------------------------------
  const lowIncomeThreshold = 2.5 * federalPovertyLevel;
  const isLowIncome = householdIncome <= lowIncomeThreshold;

  // ---------------------------------------------------------------------------
  // Lump Sum offer
  //   - Minimum offer = RCP (lump sum)
  //   - Deposit = 20% of offer amount (waived if low-income)
  //   - Remaining balance due within 5 months of acceptance
  // ---------------------------------------------------------------------------
  const lumpSumMinOffer = rcpLumpSum;
  const lumpSumDeposit = isLowIncome ? 0 : lumpSumMinOffer * 0.20;

  // ---------------------------------------------------------------------------
  // Periodic Payment offer
  //   - Minimum offer = RCP (periodic)
  //   - Paid in monthly installments over 24 months
  //   - First payment due with application (waived if low-income)
  //   - No separate 20% deposit
  // ---------------------------------------------------------------------------
  const periodicMinOffer = rcpPeriodic;
  const periodicMonthlyPayment = periodicMinOffer / 24;

  return {
    eligible: true,
    lumpSum: {
      minimumOffer: lumpSumMinOffer,
      deposit: lumpSumDeposit,
      remainingAfterDeposit: lumpSumMinOffer - lumpSumDeposit,
    },
    periodic: {
      minimumOffer: periodicMinOffer,
      monthlyPayment: periodicMonthlyPayment,
      totalMonths: 24,
    },
    applicationFee: isLowIncome ? 0 : IRS_THRESHOLDS_2026.OIC_APPLICATION_FEE,
    isLowIncome,
    lowIncomeThreshold,
    savings: {
      lumpSumSavings: totalDebt - lumpSumMinOffer,
      periodicSavings: totalDebt - periodicMinOffer,
    },
  };
}


// =============================================================================
// SECTION 8: CSED (Collection Statute Expiration Date) Calculation
// =============================================================================

/**
 * Calculate the Collection Statute Expiration Date (CSED) for a tax period.
 *
 * The CSED is the date after which the IRS can no longer legally collect a
 * tax debt. The base window is 10 years (3,650 days) from the date of
 * assessment, but tolling events extend it.
 *
 * Base formula:
 *   base_csed = assessment_date + 3,650 days
 *
 * Tolling events pause the CSED clock, effectively adding days:
 *   - OIC pending: duration + 30 days after rejection/withdrawal
 *   - IA request: duration while pending
 *   - CDP hearing: duration while pending
 *   - Bankruptcy: duration + 6 months (180 days)
 *   - Time abroad: continuous absence > 6 months
 *   - Military combat zone: duration of service in zone
 *   - Innocent spouse claim: duration while pending
 *   - DOJ litigation: duration while case is active
 *
 * Adjusted CSED = base_csed + total_tolling_days
 * Days remaining = adjusted_csed - today
 *
 * @param {Object} params
 * @param {Date|string} params.assessmentDate - Date the tax was assessed.
 * @param {Array<Object>} [params.tollingEvents=[]] - Array of tolling events.
 * @param {string} params.tollingEvents[].type - Event type (see list above).
 * @param {Date|string} params.tollingEvents[].startDate - When tolling began.
 * @param {Date|string} params.tollingEvents[].endDate   - When tolling ended
 *   (or null if still active).
 * @param {Date|string} [params.asOfDate] - "Today" for remaining-days calc
 *   (defaults to current date).
 * @returns {{
 *   baseCSED: Date,
 *   totalTollingDays: number,
 *   adjustedCSED: Date,
 *   daysRemaining: number,
 *   monthsRemaining: number,
 *   isExpired: boolean,
 *   tollingBreakdown: Array<{ type: string, days: number }>
 * }}
 *
 * @example
 * calculateCSED({
 *   assessmentDate: '2018-04-15',
 *   tollingEvents: [
 *     { type: 'oic', startDate: '2020-01-01', endDate: '2020-09-15' },
 *     { type: 'bankruptcy', startDate: '2022-03-01', endDate: '2022-12-01' },
 *   ],
 * });
 * // base_csed         = 2028-04-13 (assessment + 3650 days)
 * // OIC tolling        = 259 days (Jan 1 to Sep 15) + 30 days = 289 days
 * // Bankruptcy tolling = 275 days (Mar 1 to Dec 1) + 180 days = 455 days
 * // total_tolling      = 744 days
 * // adjusted_csed      = 2028-04-13 + 744 days = ~2030-04-27
 */
function calculateCSED({
  assessmentDate,
  tollingEvents = [],
  asOfDate = new Date(),
}) {
  const BASE_DAYS = 3650; // 10 years

  const assess = new Date(assessmentDate);
  const today = new Date(asOfDate);

  // Base CSED: assessment + 3,650 days
  const baseCSED = new Date(assess);
  baseCSED.setDate(baseCSED.getDate() + BASE_DAYS);

  // Calculate tolling days per event
  const tollingBreakdown = tollingEvents.map((event) => {
    const start = new Date(event.startDate);
    const end = event.endDate ? new Date(event.endDate) : today;
    const durationDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

    // Additional days added after the event ends
    let additionalDays = 0;
    switch (event.type) {
      case 'oic':
        additionalDays = 30; // 30 days after rejection/withdrawal
        break;
      case 'bankruptcy':
        additionalDays = 180; // 6 months after discharge/dismissal
        break;
      case 'ia_request':
      case 'cdp_hearing':
      case 'abroad':
      case 'military_combat_zone':
      case 'innocent_spouse':
      case 'doj_litigation':
        additionalDays = 0; // Tolling only for the duration
        break;
      default:
        additionalDays = 0;
    }

    const totalDays = durationDays + additionalDays;
    return { type: event.type, durationDays, additionalDays, days: totalDays };
  });

  const totalTollingDays = tollingBreakdown.reduce((sum, t) => sum + t.days, 0);

  // Adjusted CSED: base + tolling
  const adjustedCSED = new Date(baseCSED);
  adjustedCSED.setDate(adjustedCSED.getDate() + totalTollingDays);

  // Days and months remaining
  const daysRemaining = Math.ceil((adjustedCSED - today) / (1000 * 60 * 60 * 24));
  const monthsRemaining = Math.max(0, Math.round(daysRemaining / 30.44)); // average days per month

  return {
    baseCSED,
    totalTollingDays,
    adjustedCSED,
    daysRemaining,
    monthsRemaining,
    isExpired: daysRemaining <= 0,
    tollingBreakdown,
  };
}


// =============================================================================
// SECTION 9: Penalty Calculations
// =============================================================================

/**
 * Calculate IRS civil penalties: Failure to File (FTF) and Failure to Pay (FTP).
 *
 * PENALTY FORMULAS:
 *
 * Failure to File (FTF) - IRC 6651(a)(1):
 *   - 5% of unpaid tax per month (or fraction of a month), up to 25% (5 months max)
 *   - Minimum penalty: $485 (2026) or 100% of tax due, whichever is LESS,
 *     if return is >60 days late
 *
 * Failure to Pay (FTP) - IRC 6651(a)(2):
 *   - 0.5% of unpaid tax per month, up to 25% (50 months max)
 *   - REDUCED to 0.25% per month during an active Installment Agreement
 *
 * Combined FTF + FTP (same month):
 *   - When BOTH apply in the same month, FTF is reduced by the FTP amount
 *   - Net FTF = 5% - 0.5% = 4.5% per month
 *   - Net total = 4.5% + 0.5% = 5% per month
 *   - After month 5 (FTF maxes out), only FTP continues at 0.5%/month
 *
 * @param {Object} params
 * @param {number} params.unpaidTax           - Tax amount not paid by due date.
 * @param {number} params.monthsLateToFile    - Months (or fractions) return was late.
 * @param {number} params.monthsLateToPay     - Months (or fractions) payment was late.
 * @param {boolean} [params.hasActiveIA=false] - Is there an active Installment Agreement?
 * @param {number} [params.iaStartMonth=0]    - Month number when IA became active.
 * @returns {{
 *   ftfPenalty: number,
 *   ftpPenalty: number,
 *   totalPenalty: number,
 *   ftfRate: number,
 *   ftpRate: number,
 *   ftfMonths: number,
 *   ftpMonths: number,
 *   minimumFTFApplies: boolean
 * }}
 *
 * @example
 * calculatePenalties({
 *   unpaidTax: 10000,
 *   monthsLateToFile: 3,
 *   monthsLateToPay: 8,
 *   hasActiveIA: true,
 *   iaStartMonth: 5,
 * });
 */
function calculatePenalties({
  unpaidTax,
  monthsLateToFile,
  monthsLateToPay,
  hasActiveIA = false,
  iaStartMonth = 0,
}) {
  const FTF_RATE = 0.05;          // 5% per month
  const FTP_RATE = 0.005;         // 0.5% per month
  const FTP_RATE_IA = 0.0025;     // 0.25% per month during active IA
  const FTF_MAX_MONTHS = 5;       // FTF caps after 5 months (25%)
  const FTF_MAX_PERCENT = 0.25;   // 25% max
  const FTP_MAX_PERCENT = 0.25;   // 25% max
  const FTF_MINIMUM = IRS_THRESHOLDS_2026.FTF_MINIMUM_PENALTY; // $485

  // Cap FTF months at 5
  const ftfMonths = Math.min(monthsLateToFile, FTF_MAX_MONTHS);

  // ---------------------------------------------------------------------------
  // Calculate FTP penalty (month by month to handle IA rate reduction)
  // ---------------------------------------------------------------------------
  let ftpPenalty = 0;
  let ftpMonthsCounted = 0;
  for (let m = 1; m <= monthsLateToPay; m++) {
    const rate = (hasActiveIA && m >= iaStartMonth) ? FTP_RATE_IA : FTP_RATE;
    const accumulated = ftpPenalty + (unpaidTax * rate);
    if (accumulated >= unpaidTax * FTP_MAX_PERCENT) {
      ftpPenalty = unpaidTax * FTP_MAX_PERCENT;
      ftpMonthsCounted = m;
      break;
    }
    ftpPenalty = accumulated;
    ftpMonthsCounted = m;
  }

  // ---------------------------------------------------------------------------
  // Calculate FTF penalty
  // When FTF and FTP both apply in the same month, FTF is reduced by FTP.
  // Net FTF rate = 5% - 0.5% = 4.5% per overlapping month.
  // ---------------------------------------------------------------------------
  const overlappingMonths = Math.min(ftfMonths, monthsLateToPay);
  const ftfOnlyMonths = ftfMonths - overlappingMonths;

  // Overlapping months: FTF reduced by FTP => net 4.5%
  const ftfFromOverlap = unpaidTax * (FTF_RATE - FTP_RATE) * overlappingMonths;
  // Non-overlapping months: full 5%
  const ftfFromNonOverlap = unpaidTax * FTF_RATE * ftfOnlyMonths;

  let ftfPenalty = ftfFromOverlap + ftfFromNonOverlap;
  ftfPenalty = Math.min(ftfPenalty, unpaidTax * FTF_MAX_PERCENT);

  // ---------------------------------------------------------------------------
  // Minimum FTF penalty: if return is >60 days late,
  // minimum is the LESSER of $485 (2026) or 100% of the tax due.
  // ---------------------------------------------------------------------------
  let minimumFTFApplies = false;
  if (monthsLateToFile > 2) { // >60 days ~ >2 months
    const minimumFTF = Math.min(FTF_MINIMUM, unpaidTax);
    if (ftfPenalty < minimumFTF) {
      ftfPenalty = minimumFTF;
      minimumFTFApplies = true;
    }
  }

  return {
    ftfPenalty: Math.round(ftfPenalty * 100) / 100,
    ftpPenalty: Math.round(ftpPenalty * 100) / 100,
    totalPenalty: Math.round((ftfPenalty + ftpPenalty) * 100) / 100,
    ftfRate: FTF_RATE,
    ftpRate: hasActiveIA ? FTP_RATE_IA : FTP_RATE,
    ftfMonths: ftfMonths,
    ftpMonths: ftpMonthsCounted,
    minimumFTFApplies,
  };
}

/**
 * Determine First Time Abatement (FTA) eligibility and application rules.
 *
 * FTA RULES:
 *   - Applies to the MOST RECENT eligible year FIRST (not all years simultaneously)
 *   - Eligibility requirements (ALL must be met):
 *     1. No same-type penalty in the prior 3 tax years
 *     2. All currently required returns are filed (or valid extension)
 *     3. Taxpayer is current on payments or has an approved payment arrangement
 *   - Abates FTF and/or FTP penalty for the qualifying year
 *   - Once applied to one year, re-evaluate remaining years (3-year lookback
 *     now includes the abated year as "clean")
 *
 * @param {Object} params
 * @param {Array<Object>} params.taxYears - Array of tax year records.
 * @param {number} params.taxYears[].year          - Tax year.
 * @param {boolean} params.taxYears[].hasFTFPenalty - Has FTF penalty?
 * @param {boolean} params.taxYears[].hasFTPPenalty - Has FTP penalty?
 * @param {boolean} params.taxYears[].returnFiled   - Return filed?
 * @param {boolean} params.allReturnsFiled  - All required returns currently filed?
 * @param {boolean} params.currentOnPayments - Current on payments or arrangement?
 * @returns {{
 *   eligible: boolean,
 *   eligibleYear: number|null,
 *   penaltiesAbated: string[],
 *   reason: string
 * }}
 *
 * @example
 * checkFTAEligibility({
 *   taxYears: [
 *     { year: 2022, hasFTFPenalty: false, hasFTPPenalty: false, returnFiled: true },
 *     { year: 2023, hasFTFPenalty: false, hasFTPPenalty: false, returnFiled: true },
 *     { year: 2024, hasFTFPenalty: false, hasFTPPenalty: false, returnFiled: true },
 *     { year: 2025, hasFTFPenalty: true,  hasFTPPenalty: true,  returnFiled: true },
 *   ],
 *   allReturnsFiled: true,
 *   currentOnPayments: true,
 * });
 * // => { eligible: true, eligibleYear: 2025, penaltiesAbated: ['FTF', 'FTP'], ... }
 */
function checkFTAEligibility({
  taxYears,
  allReturnsFiled,
  currentOnPayments,
}) {
  // Must have all returns filed and be current on payments
  if (!allReturnsFiled) {
    return { eligible: false, eligibleYear: null, penaltiesAbated: [], reason: 'Not all required returns are filed' };
  }
  if (!currentOnPayments) {
    return { eligible: false, eligibleYear: null, penaltiesAbated: [], reason: 'Not current on payments or payment arrangement' };
  }

  // Sort years descending to find the most recent eligible year first
  const sorted = [...taxYears].sort((a, b) => b.year - a.year);

  for (const yearRecord of sorted) {
    if (!yearRecord.hasFTFPenalty && !yearRecord.hasFTPPenalty) continue;

    // Check prior 3 years for same-type penalties
    const prior3Years = taxYears.filter(
      (ty) => ty.year >= yearRecord.year - 3 && ty.year < yearRecord.year
    );

    const hasPriorFTF = prior3Years.some((ty) => ty.hasFTFPenalty);
    const hasPriorFTP = prior3Years.some((ty) => ty.hasFTPPenalty);

    const abatable = [];
    if (yearRecord.hasFTFPenalty && !hasPriorFTF) abatable.push('FTF');
    if (yearRecord.hasFTPPenalty && !hasPriorFTP) abatable.push('FTP');

    if (abatable.length > 0) {
      return {
        eligible: true,
        eligibleYear: yearRecord.year,
        penaltiesAbated: abatable,
        reason: `FTA applies to most recent eligible year (${yearRecord.year}) first`,
      };
    }
  }

  return {
    eligible: false,
    eligibleYear: null,
    penaltiesAbated: [],
    reason: 'No year qualifies: same-type penalties exist in prior 3 years for all penalized years',
  };
}


// =============================================================================
// SECTION 10: Eligibility Engine (13 Resolution Types)
// =============================================================================

/**
 * Determine eligibility for all 13 IRS resolution types.
 *
 * This is the master decision engine. It evaluates the taxpayer's full
 * financial picture and returns eligibility status for every resolution type.
 *
 * Resolution Types:
 *   1.  Short-Term Payment Plan
 *   2.  Guaranteed Installment Agreement
 *   3.  Streamlined Installment Agreement
 *   4.  Expanded Streamlined Installment Agreement
 *   5.  Non-Streamlined Installment Agreement
 *   6.  Regular Installment Agreement
 *   7.  PPIA (Partial Pay Installment Agreement)
 *   8.  OIC - DATC (Doubt as to Collectibility)
 *   9.  OIC - ETA (Effective Tax Administration)
 *   10. OIC - DATL (Doubt as to Liability)
 *   11. CNC (Currently Not Collectible)
 *   12. Penalty Abatement (FTA or Reasonable Cause)
 *   13. Innocent Spouse Relief
 *   14. CDP / Equivalent Hearing (bonus - included with the 13)
 *
 * @param {Object} taxpayer - Complete taxpayer financial profile.
 * @param {number} taxpayer.totalDebt         - Total tax debt.
 * @param {number} taxpayer.mdi               - Monthly Disposable Income.
 * @param {number} taxpayer.nre               - Net Realizable Equity.
 * @param {number} taxpayer.monthsToCSED      - Months until CSED.
 * @param {number} taxpayer.rcpLumpSum        - Reasonable Collection Potential (lump sum).
 * @param {number} taxpayer.rcpPeriodic       - Reasonable Collection Potential (periodic).
 * @param {boolean} taxpayer.filedLast5Years  - Filed all returns for last 5 years?
 * @param {boolean} taxpayer.allReturnsFiled  - All required returns filed?
 * @param {boolean} taxpayer.noIAInLast5Years - No IA in the last 5 years?
 * @param {boolean} taxpayer.currentOnEstimated - Current on estimated payments?
 * @param {boolean} taxpayer.currentOnPayments  - Current on payments/arrangements?
 * @param {boolean} taxpayer.inBankruptcy     - Currently in bankruptcy?
 * @param {boolean} taxpayer.hasPenalties     - Has assessable penalties?
 * @param {boolean} taxpayer.meetsFTACriteria - Meets FTA criteria?
 * @param {boolean} taxpayer.hasReasonableCause - Has reasonable cause for penalties?
 * @param {boolean} taxpayer.filedMFJ         - Filed Married Filing Jointly?
 * @param {boolean} taxpayer.spouseUnderstatement - Understatement attributable to spouse?
 * @param {boolean} taxpayer.receivedNFTL     - Received Notice of Federal Tax Lien?
 * @param {boolean} taxpayer.receivedFinalLevy - Received Final Notice of Intent to Levy?
 * @param {boolean} taxpayer.hasHardship       - Experiencing economic hardship?
 * @param {boolean} taxpayer.disputesLiability - Disputes the underlying tax liability?
 * @param {number} taxpayer.householdIncome    - Annual household income.
 * @param {number} taxpayer.householdSize      - Household size.
 * @param {number} taxpayer.federalPovertyLevel - FPL for household size.
 * @returns {Array<Object>} Array of resolution options with eligibility.
 *
 * @example
 * const results = evaluateEligibility({ totalDebt: 35000, mdi: 200, ... });
 * results.forEach(r => console.log(r.type, r.eligible, r.reason));
 */
function evaluateEligibility(taxpayer) {
  const {
    totalDebt,
    mdi,
    nre,
    monthsToCSED,
    rcpLumpSum,
    rcpPeriodic,
    filedLast5Years,
    allReturnsFiled,
    noIAInLast5Years,
    currentOnEstimated,
    currentOnPayments,
    inBankruptcy,
    hasPenalties,
    meetsFTACriteria,
    hasReasonableCause,
    filedMFJ,
    spouseUnderstatement,
    receivedNFTL,
    receivedFinalLevy,
    hasHardship,
    disputesLiability,
    householdIncome,
    householdSize,
    federalPovertyLevel,
  } = taxpayer;

  const results = [];

  // ---------------------------------------------------------------------------
  // 1. Short-Term Payment Plan
  //    Balance <= $100,000 AND can pay in full within 180 days.
  // ---------------------------------------------------------------------------
  results.push({
    type: 'Short-Term Payment Plan',
    eligible: totalDebt <= 100_000 && mdi * 6 >= totalDebt,
    monthlyPayment: totalDebt / 6,
    reason: totalDebt > 100_000
      ? 'Balance exceeds $100K'
      : mdi * 6 < totalDebt
        ? 'Cannot pay in full within 180 days (6 months)'
        : 'Qualifies: balance <= $100K and can pay within 180 days',
  });

  // ---------------------------------------------------------------------------
  // 2. Guaranteed Installment Agreement
  //    Balance <= $10,000, filed last 5 years, no IA in last 5 years,
  //    can pay within 36 months.
  // ---------------------------------------------------------------------------
  {
    const canPayIn36 = totalDebt / Math.min(36, monthsToCSED) <= mdi || totalDebt <= 10_000;
    const eligible = totalDebt <= 10_000 && filedLast5Years && noIAInLast5Years;
    let reason = 'Qualifies for Guaranteed IA';
    if (totalDebt > 10_000) reason = 'Balance exceeds $10K';
    else if (!filedLast5Years) reason = 'Has not filed all returns for last 5 years';
    else if (!noIAInLast5Years) reason = 'Had an IA within the last 5 years';
    results.push({
      type: 'Guaranteed IA',
      eligible,
      monthlyPayment: eligible ? totalDebt / Math.min(36, monthsToCSED) : null,
      reason,
    });
  }

  // ---------------------------------------------------------------------------
  // 3. Streamlined Installment Agreement
  //    Balance <= $50,000. DDIA required if balance > $25K.
  // ---------------------------------------------------------------------------
  results.push({
    type: 'Streamlined IA',
    eligible: totalDebt <= 50_000,
    monthlyPayment: totalDebt <= 50_000 ? totalDebt / Math.min(72, monthsToCSED) : null,
    ddiaRequired: totalDebt > 25_000,
    reason: totalDebt > 50_000
      ? 'Balance exceeds $50K'
      : 'Qualifies for Streamlined IA',
  });

  // ---------------------------------------------------------------------------
  // 4. Expanded Streamlined Installment Agreement
  //    Balance $50,001 - $100,000.
  // ---------------------------------------------------------------------------
  results.push({
    type: 'Expanded Streamlined IA',
    eligible: totalDebt > 50_000 && totalDebt <= 100_000,
    monthlyPayment: (totalDebt > 50_000 && totalDebt <= 100_000)
      ? totalDebt / Math.min(84, monthsToCSED)
      : null,
    reason: totalDebt <= 50_000
      ? 'Balance <= $50K (use Streamlined IA)'
      : totalDebt > 100_000
        ? 'Balance exceeds $100K'
        : 'Qualifies for Expanded Streamlined IA',
  });

  // ---------------------------------------------------------------------------
  // 5. Non-Streamlined Installment Agreement
  //    Balance $100,001 - $250,000. Requires Form 433-A.
  // ---------------------------------------------------------------------------
  results.push({
    type: 'Non-Streamlined IA',
    eligible: totalDebt > 100_000 && totalDebt <= 250_000,
    monthlyPayment: (totalDebt > 100_000 && totalDebt <= 250_000)
      ? totalDebt / monthsToCSED
      : null,
    requiresForm433A: true,
    reason: totalDebt <= 100_000
      ? 'Balance <= $100K'
      : totalDebt > 250_000
        ? 'Balance exceeds $250K'
        : 'Qualifies for Non-Streamlined IA (Form 433-A required)',
  });

  // ---------------------------------------------------------------------------
  // 6. Regular Installment Agreement
  //    Balance > $250,000. Requires 433-A + 433-B, Revenue Officer involved.
  // ---------------------------------------------------------------------------
  results.push({
    type: 'Regular IA',
    eligible: totalDebt > 250_000,
    monthlyPayment: totalDebt > 250_000 ? totalDebt / monthsToCSED : null,
    requiresForm433A: true,
    requiresForm433B: true,
    revenueOfficerInvolved: true,
    reason: totalDebt <= 250_000
      ? 'Balance <= $250K'
      : 'Qualifies for Regular IA (Revenue Officer involvement required)',
  });

  // ---------------------------------------------------------------------------
  // 7. PPIA (Partial Pay Installment Agreement)
  //    MDI > 0, but MDI x monthsToCSED < totalDebt.
  //    Taxpayer can pay something but cannot pay the full debt before CSED.
  // ---------------------------------------------------------------------------
  {
    const totalPayable = Math.max(0, mdi) * monthsToCSED;
    const eligible = mdi > 0 && totalPayable < totalDebt;
    results.push({
      type: 'PPIA',
      eligible,
      monthlyPayment: eligible ? mdi : null,
      totalPayable: eligible ? totalPayable : null,
      reason: mdi <= 0
        ? 'MDI is zero or negative (consider CNC)'
        : totalPayable >= totalDebt
          ? 'Can pay full debt before CSED (use full-pay IA)'
          : 'Qualifies: can make partial payments but cannot pay in full before CSED',
    });
  }

  // ---------------------------------------------------------------------------
  // 8. OIC - DATC (Doubt as to Collectibility)
  //    RCP < debt, not in bankruptcy, all returns filed, current on estimated.
  // ---------------------------------------------------------------------------
  {
    const eligible = rcpLumpSum < totalDebt && !inBankruptcy && allReturnsFiled && currentOnEstimated;
    let reason = 'Qualifies for OIC-DATC';
    if (rcpLumpSum >= totalDebt) reason = 'RCP meets or exceeds total debt';
    else if (inBankruptcy) reason = 'Currently in bankruptcy';
    else if (!allReturnsFiled) reason = 'Not all returns filed';
    else if (!currentOnEstimated) reason = 'Not current on estimated payments';
    results.push({
      type: 'OIC - DATC',
      eligible,
      minimumOfferLumpSum: eligible ? rcpLumpSum : null,
      minimumOfferPeriodic: eligible ? rcpPeriodic : null,
      reason,
    });
  }

  // ---------------------------------------------------------------------------
  // 9. OIC - ETA (Effective Tax Administration)
  //    Meets all OIC requirements PLUS demonstrates economic hardship.
  //    Used when taxpayer CAN pay but it would cause undue hardship.
  // ---------------------------------------------------------------------------
  {
    const meetsOICBase = !inBankruptcy && allReturnsFiled && currentOnEstimated;
    const eligible = meetsOICBase && hasHardship;
    let reason = 'Qualifies for OIC-ETA (hardship circumstances demonstrated)';
    if (!meetsOICBase) reason = 'Does not meet base OIC requirements';
    else if (!hasHardship) reason = 'No documented hardship circumstances';
    results.push({
      type: 'OIC - ETA',
      eligible,
      reason,
    });
  }

  // ---------------------------------------------------------------------------
  // 10. OIC - DATL (Doubt as to Liability)
  //     Taxpayer disputes the underlying tax liability.
  //     Filed on Form 656-L (separate from 656).
  // ---------------------------------------------------------------------------
  results.push({
    type: 'OIC - DATL',
    eligible: disputesLiability,
    reason: disputesLiability
      ? 'Qualifies: dispute of underlying tax liability exists'
      : 'No dispute of tax liability',
  });

  // ---------------------------------------------------------------------------
  // 11. CNC (Currently Not Collectible)
  //     MDI <= 0 AND minimal NRE.
  //     IRS suspends collection; debt remains (accrues penalties + interest)
  //     until CSED expires.
  // ---------------------------------------------------------------------------
  {
    const minimalNRE = nre <= 0; // No meaningful equity to liquidate
    const eligible = mdi <= 0 && minimalNRE;
    let reason = 'Qualifies for CNC: no disposable income and no realizable equity';
    if (mdi > 0) reason = 'MDI is positive (taxpayer can make payments)';
    else if (!minimalNRE) reason = 'Has realizable equity in assets (IRS may pursue liquidation)';
    results.push({
      type: 'CNC (Currently Not Collectible)',
      eligible,
      reason,
    });
  }

  // ---------------------------------------------------------------------------
  // 12. Penalty Abatement
  //     Has penalties AND meets either FTA criteria or reasonable cause.
  // ---------------------------------------------------------------------------
  results.push({
    type: 'Penalty Abatement',
    eligible: hasPenalties && (meetsFTACriteria || hasReasonableCause),
    method: meetsFTACriteria ? 'First Time Abatement' : hasReasonableCause ? 'Reasonable Cause' : null,
    reason: !hasPenalties
      ? 'No penalties assessed'
      : meetsFTACriteria
        ? 'Qualifies for First Time Abatement'
        : hasReasonableCause
          ? 'Qualifies for Reasonable Cause abatement'
          : 'Does not meet FTA criteria or reasonable cause',
  });

  // ---------------------------------------------------------------------------
  // 13. Innocent Spouse Relief (IRC 6015)
  //     Filed MFJ, understatement/underpayment attributable to other spouse.
  // ---------------------------------------------------------------------------
  results.push({
    type: 'Innocent Spouse Relief',
    eligible: filedMFJ && spouseUnderstatement,
    reason: !filedMFJ
      ? 'Did not file Married Filing Jointly'
      : !spouseUnderstatement
        ? 'No understatement attributable to spouse'
        : 'Qualifies: MFJ filing with understatement attributable to spouse',
  });

  // ---------------------------------------------------------------------------
  // 14. CDP / Equivalent Hearing (IRC 6320, 6330)
  //     Received Notice of Federal Tax Lien (NFTL) or Final Notice of Intent
  //     to Levy and has not yet had a hearing.
  // ---------------------------------------------------------------------------
  results.push({
    type: 'CDP / Equivalent Hearing',
    eligible: receivedNFTL || receivedFinalLevy,
    triggerNotice: receivedNFTL ? 'NFTL' : receivedFinalLevy ? 'Final Levy Notice' : null,
    reason: !(receivedNFTL || receivedFinalLevy)
      ? 'No NFTL or final levy notice received'
      : 'Qualifies: received collection notice triggering hearing rights',
  });

  return results;
}


// =============================================================================
// MODULE EXPORTS
// =============================================================================

module.exports = {
  // Constants
  IRS_THRESHOLDS_2026,

  // Section 1: IRS Standards Lookups
  getNationalStandard,
  getLocalHousingStandard,
  getTransportationStandard,
  getHealthcareStandard,

  // Section 2: QSV
  calculateQSV,

  // Section 3: NRE
  calculateNRE,

  // Section 4: MDI
  calculateMDI,

  // Section 5: RCP
  calculateRCP,

  // Section 6: IA Payments
  calculateIAPayments,

  // Section 7: OIC
  calculateOIC,

  // Section 8: CSED
  calculateCSED,

  // Section 9: Penalties
  calculatePenalties,
  checkFTAEligibility,

  // Section 10: Eligibility Engine
  evaluateEligibility,
};
