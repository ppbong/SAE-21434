/**
 * 风险矩阵（Risk Matrix）
 */
const RISK_MATRIX = [
    { impactRating: 'Severe', attackFeasibilityRating: 'Very low', value: 2 },
    { impactRating: 'Severe', attackFeasibilityRating: 'Low', value: 3 },
    { impactRating: 'Severe', attackFeasibilityRating: 'Medium', value: 4 },
    { impactRating: 'Severe', attackFeasibilityRating: 'High', value: 5 },
    { impactRating: 'Major', attackFeasibilityRating: 'Very low', value: 1 },
    { impactRating: 'Major', attackFeasibilityRating: 'Low', value: 2 },
    { impactRating: 'Major', attackFeasibilityRating: 'Medium', value: 3 },
    { impactRating: 'Major', attackFeasibilityRating: 'High', value: 4 },
    { impactRating: 'Moderate', attackFeasibilityRating: 'Very low', value: 1 },
    { impactRating: 'Moderate', attackFeasibilityRating: 'Low', value: 2 },
    { impactRating: 'Moderate', attackFeasibilityRating: 'Medium', value: 2 },
    { impactRating: 'Moderate', attackFeasibilityRating: 'High', value: 3 },
    { impactRating: 'Negligible', attackFeasibilityRating: 'Very low', value: 1 },
    { impactRating: 'Negligible', attackFeasibilityRating: 'Low', value: 1 },
    { impactRating: 'Negligible', attackFeasibilityRating: 'Medium', value: 1 },
    { impactRating: 'Negligible', attackFeasibilityRating: 'High', value: 1 },
];
/**
 * 获取风险矩阵
 *
 * @returns {RiskMatrixCell[]} 风险矩阵
 */
export const getRiskMatrix = () => {
    return RISK_MATRIX;
};
/**
 * 影响等级风险值（Impact Rating Risk Value）
 */
const RISK_MATRIX_IMPACT_RATING_RISK_VALUES = [
    { impactRating: 'Negligible', value: 0 },
    { impactRating: 'Moderate', value: 1 },
    { impactRating: 'Major', value: 1.5 },
    { impactRating: 'Severe', value: 2 },
];
/**
 * 获取影响等级风险值列表
 *
 * @returns {RiskMatrixImpactRatingRiskValue[]} 影响等级风险值列表
 */
export const getRiskMatrixImpactRatingRiskValues = () => {
    return RISK_MATRIX_IMPACT_RATING_RISK_VALUES;
};
/**
 * 攻击可行性等级风险值（Attack Feasibility Rating Risk Value）
 */
const RISK_MATRIX_ATTACK_FEASIBILITY_RATING_RISK_VALUES = [
    { attackFeasibilityRating: 'Very low', value: 0 },
    { attackFeasibilityRating: 'Low', value: 1 },
    { attackFeasibilityRating: 'Medium', value: 1.5 },
    { attackFeasibilityRating: 'High', value: 2 },
];
/**
 * 获取攻击可行性等级风险值列表
 *
 * @returns {RiskMatrixAttackFeasibilityRatingRiskValue[]} 攻击可行性等级风险值列表
 */
export const getRiskMatrixAttackFeasibilityRatingRiskValues = () => {
    return RISK_MATRIX_ATTACK_FEASIBILITY_RATING_RISK_VALUES;
};
/**
 * 获取风险矩阵值
 *
 * @param {ImpactRating} impactRating 影响等级
 * @param {AttackFeasibilityRating} attackFeasibilityRating 攻击可行性等级
 * @returns {number} 风险值
 */
export const getRiskMatrixValue = (impactRating, attackFeasibilityRating) => {
    const riskMatrixCell = RISK_MATRIX.find((cell) => cell.impactRating === impactRating && cell.attackFeasibilityRating === attackFeasibilityRating);
    if (!riskMatrixCell) {
        throw new Error(`Risk matrix cell with impact rating ${impactRating} and attack feasibility rating ${attackFeasibilityRating} not found`);
    }
    return riskMatrixCell.value;
};
/**
 * 计算风险矩阵值
 *
 * @param {ImpactRating} impactRating 影响等级
 * @param {AttackFeasibilityRating} attackFeasibilityRating 攻击可行性等级
 * @returns {number} 风险值
 */
export const calculateRiskMatrixValue = (impactRating, attackFeasibilityRating) => {
    const impactRatingRiskValue = RISK_MATRIX_IMPACT_RATING_RISK_VALUES.find((cell) => cell.impactRating === impactRating)?.value || 0;
    const attackFeasibilityRatingRiskValue = RISK_MATRIX_ATTACK_FEASIBILITY_RATING_RISK_VALUES.find((cell) => cell.attackFeasibilityRating === attackFeasibilityRating)?.value || 0;
    return 1 + impactRatingRiskValue * attackFeasibilityRatingRiskValue;
};
