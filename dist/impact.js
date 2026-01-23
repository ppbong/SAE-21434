/**
 * Impact Category Options
 */
const IMPACT_CATEGORY_OPTIONS = [
    { category: 'Safety', short: 'S' },
    { category: 'Financial', short: 'F' },
    { category: 'Operational', short: 'O' },
    { category: 'Privacy', short: 'P' },
];
/**
 * Get Impact Category Options
 *
 * @returns {ImpactCategoryOption[]} impact category options
 */
export const getImpactCategoryOptions = () => {
    return IMPACT_CATEGORY_OPTIONS;
};
/**
 * Impact Rating Options
 */
const IMPACT_RATING_OPTIONS = [
    { rating: 'Severe', short: 'Se' },
    { rating: 'Major', short: 'Ma' },
    { rating: 'Moderate', short: 'Mo' },
    { rating: 'Negligible', short: 'Ne' },
];
/**
 * Get Impact Rating Options
 *
 * @returns {ImpactRatingOption[]} impact rating options
 */
export const getImpactRatingOptions = () => {
    return IMPACT_RATING_OPTIONS;
};
/**
 * Adverse Consequence Options
 */
const IMPACT_ADVERSE_CONSEQUENCE_OPTIONS = [
    { consequence: 'Involving Vehicle', short: 'IV' },
    { consequence: 'Involving Vehicle Function', short: 'IVF' },
    { consequence: 'Affecting Road User', short: 'ARU' },
];
/**
 * Get Adverse Consequence Options
 *
 * @returns {AdverseConsequenceOption[]} adverse consequence options
 */
export const getAdverseConsequenceOptions = () => {
    return IMPACT_ADVERSE_CONSEQUENCE_OPTIONS;
};
