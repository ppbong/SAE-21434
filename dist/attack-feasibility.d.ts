/**
 * 攻击可行性等级（Attack Feasibility Rating）
 *
 * High - 高
 * Medium - 中
 * Low - 低
 * Very low - 非常低
 */
export type AttackFeasibilityRating = 'High' | 'Medium' | 'Low' | 'Very low';
/**
 * Attack Feasibility Rating Short
 *
 * H - High（高）
 * M - Medium（中）
 * L - Low（低）
 * V - Very low（非常低）
 */
export type AttackFeasibilityRatingShort = 'H' | 'M' | 'L' | 'V';
/**
 * Attack Feasibility Rating Option
 *
 * @property {AttackFeasibilityRating} rating - attack feasibility rating
 * @property {AttackFeasibilityRatingShort} short - attack feasibility rating short
 */
export interface AttackFeasibilityRatingOption {
    rating: AttackFeasibilityRating;
    short: AttackFeasibilityRatingShort;
}
/**
 * Get Attack Feasibility Rating Options
 *
 * @returns {AttackFeasibilityRatingOption[]} attack feasibility rating options
 */
export declare const getAttackFeasibilityRatingOptions: () => AttackFeasibilityRatingOption[];
/**
 * 攻击可行性评估方法（Attack Feasibility Assessment Methodology）
 *
 * Attack Potential Based - 基于攻击潜力
 * CVSS Based - 基于CVSS
 * Attack Vector Based - 基于攻击向量
 */
export type AttackFeasibilityAssessmentMethodology = 'Attack Potential Based' | 'CVSS Based' | 'Attack Vector Based';
/**
 * Attack Feasibility Assessment Methodology Short
 *
 * AP-Based - Attack Potential Based（基于攻击潜力）
 * CVSS-Based - CVSS Based（基于CVSS）
 * AV-Based - Attack Vector Based（基于攻击向量）
 */
export type AttackFeasibilityAssessmentMethodologyShort = 'AP-Based' | 'CVSS-Based' | 'AV-Based';
/**
 * Attack Feasibility Assessment Methodology Option
 *
 * @property {AttackFeasibilityAssessmentMethodology} methodology - attack feasibility assessment methodology
 * @property {AttackFeasibilityAssessmentMethodologyShort} short - attack feasibility assessment methodology short
 */
export interface AttackFeasibilityAssessmentMethodologyOption {
    methodology: AttackFeasibilityAssessmentMethodology;
    short: AttackFeasibilityAssessmentMethodologyShort;
}
/**
 * Get Attack Feasibility Assessment Methodology Options
 *
 * @returns {AttackFeasibilityAssessmentMethodologyOption[]} attack feasibility assessment methodology options
 */
export declare const getAttackFeasibilityAssessmentMethodologyOptions: () => AttackFeasibilityAssessmentMethodologyOption[];
