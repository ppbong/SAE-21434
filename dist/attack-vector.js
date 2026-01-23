/**
 * Attack Vector Options
 */
const ATTACK_VECTOR_OPTIONS = [
    { criteria: 'Physical', short: 'P' },
    { criteria: 'Local', short: 'L' },
    { criteria: 'Adjacent', short: 'A' },
    { criteria: 'Network', short: 'N' },
];
/**
 * Get Attack Vector Options
 *
 * @function getAttackVectorOptions
 * @returns {AttackVectorOption[]} Attack Vector Options
 */
export const getAttackVectorOptions = () => {
    return ATTACK_VECTOR_OPTIONS;
};
/**
 * Determine Attack Feasibility Rating With Attack Vector
 *
 * @param {AttackVector} attackVector Attack Vector
 * @returns {AttackFeasibilityRating} Attack Feasibility Rating
 */
export const determineAttackFeasibilityRatingWithAttackVector = (attackVector) => {
    switch (attackVector) {
        case 'Network': return 'High';
        case 'Adjacent': return 'Medium';
        case 'Local': return 'Low';
        case 'Physical': return 'Very low';
        default: throw new Error(`Attack vector value ${attackVector} invalid`);
    }
};
