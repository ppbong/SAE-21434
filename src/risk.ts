import { ImpactRating } from "./impact"
import { AttackFeasibilityRating } from "./attack-feasibility"
import { DamageScenario } from "./damage"
import { ThreatScenario } from "./threat"
import { AttackPath } from "./attack-path"

/**
 * 风险等级（Risk Level）
 * 
 * Low - 低风险
 * Medium - 中风险
 * High - 高风险
 * Critical - 严重风险
 */
export type RiskLevel = "Low" | "Medium" | "High" | "Critical"

/**
 * 风险处置（Risk Treatment）
 * 
 * Avoiding - 避免
 * Reducing - 减少
 * Sharing - 分散
 * Retaining - 保留
 */
export type RiskTreatment = 'Avoiding' | 'Reducing' | 'Sharing' | 'Retaining'

/**
 * 风险矩阵单元格（Risk Matrix Cell）
 * 
 * @property {ImpactRating} impactRating - 影响等级
 * @property {AttackFeasibilityRating} attackFeasibilityRating - 攻击可行性等级
 * @property {number} value - 风险值
 */
export interface RiskMatrixCell {
    impactRating: ImpactRating
    attackFeasibilityRating: AttackFeasibilityRating
    value: number
}

/**
 * 风险矩阵（Risk Matrix）
 */
const RISK_MATRIX: RiskMatrixCell[] = [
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
]

/**
 * 获取风险矩阵
 * 
 * @returns {RiskMatrixCell[]} 风险矩阵
 */
export const getRiskMatrix = (): RiskMatrixCell[] => {
    return RISK_MATRIX
}

/**
 * 影响等级风险值（Impact Rating Risk Value）
 * 
 * @property {ImpactRating} impactRating - 影响等级
 * @property {number} value - 风险值
 */
export interface RiskMatrixImpactRatingRiskValue {
    impactRating: ImpactRating
    value: number
}

/**
 * 影响等级风险值（Impact Rating Risk Value）
 */
const RISK_MATRIX_IMPACT_RATING_RISK_VALUES: RiskMatrixImpactRatingRiskValue[] = [
    { impactRating: 'Negligible', value: 0 },
    { impactRating: 'Moderate', value: 1 },
    { impactRating: 'Major', value: 1.5 },
    { impactRating: 'Severe', value: 2 },
]

/**
 * 获取影响等级风险值列表
 * 
 * @returns {RiskMatrixImpactRatingRiskValue[]} 影响等级风险值列表
 */
export const getRiskMatrixImpactRatingRiskValues = (): RiskMatrixImpactRatingRiskValue[] => {
    return RISK_MATRIX_IMPACT_RATING_RISK_VALUES
}

/**
 * 攻击可行性等级风险值（Attack Feasibility Rating Risk Value）
 * 
 * @property {AttackFeasibilityRating} attackFeasibilityRating - 攻击可行性等级
 * @property {number} value - 风险值
 */
export interface RiskMatrixAttackFeasibilityRatingRiskValue {
    attackFeasibilityRating: AttackFeasibilityRating
    value: number
}

/**
 * 攻击可行性等级风险值（Attack Feasibility Rating Risk Value）
 */
const RISK_MATRIX_ATTACK_FEASIBILITY_RATING_RISK_VALUES: RiskMatrixAttackFeasibilityRatingRiskValue[] = [
    { attackFeasibilityRating: 'Very low', value: 0 },
    { attackFeasibilityRating: 'Low', value: 1 },
    { attackFeasibilityRating: 'Medium', value: 1.5 },
    { attackFeasibilityRating: 'High', value: 2 },
]

/**
 * 获取攻击可行性等级风险值列表
 * 
 * @returns {RiskMatrixAttackFeasibilityRatingRiskValue[]} 攻击可行性等级风险值列表
 */
export const getRiskMatrixAttackFeasibilityRatingRiskValues = (): RiskMatrixAttackFeasibilityRatingRiskValue[] => {
    return RISK_MATRIX_ATTACK_FEASIBILITY_RATING_RISK_VALUES
}

/**
 * 获取风险矩阵值
 * 
 * @param {ImpactRating} impactRating 影响等级
 * @param {AttackFeasibilityRating} attackFeasibilityRating 攻击可行性等级
 * @returns {number} 风险值
 */
export const getRiskMatrixValue = (impactRating: ImpactRating, attackFeasibilityRating: AttackFeasibilityRating): number => {
    const riskMatrixCell = RISK_MATRIX.find((cell) => cell.impactRating === impactRating && cell.attackFeasibilityRating === attackFeasibilityRating)

    if (!riskMatrixCell) {
        throw new Error(`Risk matrix cell with impact rating ${impactRating} and attack feasibility rating ${attackFeasibilityRating} not found`)
    }

    return riskMatrixCell.value
}

/**
 * 计算风险矩阵值
 * 
 * @param {ImpactRating} impactRating 影响等级
 * @param {AttackFeasibilityRating} attackFeasibilityRating 攻击可行性等级
 * @returns {number} 风险值
 */
export const calculateRiskMatrixValue = (impactRating: ImpactRating, attackFeasibilityRating: AttackFeasibilityRating): number => {
    const impactRatingRiskValue = RISK_MATRIX_IMPACT_RATING_RISK_VALUES.find((cell) => cell.impactRating === impactRating)?.value || 0
    const attackFeasibilityRatingRiskValue = RISK_MATRIX_ATTACK_FEASIBILITY_RATING_RISK_VALUES.find((cell) => cell.attackFeasibilityRating === attackFeasibilityRating)?.value || 0
    return 1 + impactRatingRiskValue * attackFeasibilityRatingRiskValue
}

/**
 * 网络安全风险（Cybersecurity Risk）
 * 
 * @property {string} name 风险名称
 * @property {string} code 风险代码（例如：RISK-001）
 * @property {string} description 风险描述
 * @property {DamageScenario} relatedDamageScenario 相关危害场景
 * @property {ThreatScenario} relatedThreatScenario 相关威胁场景
 * @property {AttackPath} relatedAttackPath 相关攻击路径
 * @property {AttackFeasibilityRating} attackFeasibilityRating 攻击可行性等级
 * @property {string | number} riskValue 风险值
 * @property {RiskTreatment} riskTreatmentDecision 风险处置决策
 * @property {string} riskTreatmentDescription 风险处置描述
 */
export interface CybersecurityRisk {
    name: string
    code: string
    description: string
    relatedDamageScenario?: DamageScenario
    relatedThreatScenario?: ThreatScenario
    relatedAttackPath?: AttackPath
    attackFeasibilityRating?: AttackFeasibilityRating
    riskValue?: string | number
    riskTreatmentDecision?: RiskTreatment
    riskTreatmentDescription?: string
}

/**
 * 风险因子（Risk Factor）
 * 
 * @property {string} factor 风险因子
 * @property {RiskLevel} severity 风险等级
 * @property {ImpactRating} impact 风险影响等级
 * @property {number} likelihood 风险发生概率
 */
export interface RiskFactor {
    factor: string
    severity: RiskLevel
    impact: ImpactRating
    likelihood: number
}
