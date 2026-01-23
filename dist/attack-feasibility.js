/**
 * Attack Feasibility Rating Options
 */
const ATTACK_FEASIBILITY_RATING_OPTIONS = [
    { rating: 'High', short: 'H' },
    { rating: 'Medium', short: 'M' },
    { rating: 'Low', short: 'L' },
    { rating: 'Very low', short: 'V' },
];
/**
 * Get Attack Feasibility Rating Options
 *
 * @returns {AttackFeasibilityRatingOption[]} attack feasibility rating options
 */
export const getAttackFeasibilityRatingOptions = () => {
    return ATTACK_FEASIBILITY_RATING_OPTIONS;
};
/**
 * Attack Feasibility Assessment Methodology Options
 */
const ATTACK_FEASIBILITY_ASSESSMENT_METHODOLGY_OPTIONS = [
    { methodology: 'Attack Potential Based', short: 'AP-Based' },
    { methodology: 'CVSS Based', short: 'CVSS-Based' },
    { methodology: 'Attack Vector Based', short: 'AV-Based' },
];
/**
 * Get Attack Feasibility Assessment Methodology Options
 *
 * @returns {AttackFeasibilityAssessmentMethodologyOption[]} attack feasibility assessment methodology options
 */
export const getAttackFeasibilityAssessmentMethodologyOptions = () => {
    return ATTACK_FEASIBILITY_ASSESSMENT_METHODOLGY_OPTIONS;
};
