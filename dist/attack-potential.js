/**
 * Attack Potential Core Parameter Option List
 */
const ATTACK_POTENTIAL_CORE_PARAMETER_OPTIONS = [
    { parameter: 'Elapsed Time', short: 'ET' },
    { parameter: 'Specialist Expertise', short: 'SE' },
    { parameter: 'Knowledge of the item or component', short: 'KoIC' },
    { parameter: 'Window of Opportunity', short: 'WoO' },
    { parameter: 'Equipment', short: 'Eq' }
];
/**
 * Get Attack Potential Core Parameter Options
 *
 * @returns {AttackPotentialCoreParameterOption[]} attack potential core parameter options
 */
export const getAttackPotentialCoreParameterOptions = () => {
    return ATTACK_POTENTIAL_CORE_PARAMETER_OPTIONS;
};
/**
 * Attack Potential Parameter Value Options
 */
const ATTACK_POTENTIAL_PARAMETER_VALUE_OPTIONS = [
    {
        elapsedTimeOptions: [
            { parameter: '<=1 day', short: 'LE1D', value: 0 },
            { parameter: '<=1 week', short: 'LE1W', value: 1 },
            { parameter: '<=1 month', short: 'LE1M', value: 4 },
            { parameter: '<=6 months', short: 'LE6M', value: 17 },
            { parameter: '>6 months', short: 'GT6M', value: 19 },
        ],
        specialistExpertiseOptions: [
            { parameter: 'Layman', short: 'LY', value: 0 },
            { parameter: 'Proficient', short: 'PF', value: 3 },
            { parameter: 'Expert', short: 'EX', value: 6 },
            { parameter: 'Multiple experts', short: 'MX', value: 8 },
        ],
        knowledgeOfTheItemOrComponentOptions: [
            { parameter: 'Public information', short: 'PI', value: 0 },
            { parameter: 'Restricted information', short: 'RI', value: 3 },
            { parameter: 'Confidential information', short: 'CI', value: 7 },
            { parameter: 'Strictly confidential information', short: 'SCI', value: 11 },
        ],
        windowOfOpportunityOptions: [
            { parameter: 'Unlimited', short: 'UN', value: 0 },
            { parameter: 'Easy', short: 'EA', value: 1 },
            { parameter: 'Moderate', short: 'MO', value: 4 },
            { parameter: 'Difficult', short: 'DI', value: 10 },
        ],
        equipmentOptions: [
            { parameter: 'Standard', short: 'ST', value: 0 },
            { parameter: 'Specialized', short: 'SP', value: 4 },
            { parameter: 'Bespoke', short: 'BS', value: 7 },
            { parameter: 'Multiple bespoke', short: 'MB', value: 9 },
        ],
    },
];
/**
 * Get Attack Potential Parameter Value Options
 *
 * @returns {AttackPotentialParameterValueOption[]} attack potential parameter value options
 */
export const getAttackPotentialParameterValueOptions = () => {
    return ATTACK_POTENTIAL_PARAMETER_VALUE_OPTIONS;
};
/**
 * Get Attack Potential Score Value
 *
 * @param {AttackPotentialParameterSelectedValue} selectedParameter attack potential parameter selected value
 * @returns {AttackPotentialScoreValue} attack potential score value
 */
export const getAttackPotentialScore = (selectedParameter) => {
    return {
        elapsedTime: selectedParameter.elapsedTime.value,
        specialistExpertise: selectedParameter.specialistExpertise.value,
        knowledgeOfTheItemOrComponent: selectedParameter.knowledgeOfTheItemOrComponent.value,
        windowOfOpportunity: selectedParameter.windowOfOpportunity.value,
        equipment: selectedParameter.equipment.value,
    };
};
/**
 * Calculate Attack Potential Score
 *
 * @param {AttackPotentialScoreValue} scoreValue attack potential score value
 * @returns {number} attack potential score total
 */
export const calculateAttackPotentialScore = (scoreValue) => {
    return scoreValue.elapsedTime + scoreValue.specialistExpertise + scoreValue.knowledgeOfTheItemOrComponent + scoreValue.windowOfOpportunity + scoreValue.equipment;
};
/**
 * Determine Attack Feasibility Rating With Attack Potential Score
 *
 * @param {number} attackPotentialScore attack potential score
 * @returns {AttackFeasibilityRating} attack feasibility rating
 */
export const determineAttackFeasibilityRatingWithAttackPotentialScore = (attackPotentialScore) => {
    if (attackPotentialScore >= 0 && attackPotentialScore <= 9) {
        return 'High';
    }
    if (attackPotentialScore >= 10 && attackPotentialScore <= 13) {
        return 'High';
    }
    if (attackPotentialScore >= 14 && attackPotentialScore <= 19) {
        return 'Medium';
    }
    if (attackPotentialScore >= 20 && attackPotentialScore <= 24) {
        return 'Low';
    }
    if (attackPotentialScore >= 25) {
        return 'Very low';
    }
    throw new Error(`Attack potential score ${attackPotentialScore} invalid`);
};
