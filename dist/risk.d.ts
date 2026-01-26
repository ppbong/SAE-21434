import { ImpactRating } from "./impact";
import { AttackFeasibilityRating } from "./attack-feasibility";
import { DamageScenario } from "./damage";
import { ThreatScenario } from "./threat";
import { AttackPath } from "./attack-path";
/**
 * 风险等级（Risk Level）
 *
 * Low - 低风险
 * Medium - 中风险
 * High - 高风险
 * Critical - 严重风险
 */
export type RiskLevel = "Low" | "Medium" | "High" | "Critical";
/**
 * 风险处置（Risk Treatment）
 *
 * Avoiding - 避免
 * Reducing - 减少
 * Sharing - 分散
 * Retaining - 保留
 */
export type RiskTreatment = 'Avoiding' | 'Reducing' | 'Sharing' | 'Retaining';
/**
 * 风险矩阵单元格（Risk Matrix Cell）
 *
 * @property {ImpactRating} impactRating - 影响等级
 * @property {AttackFeasibilityRating} attackFeasibilityRating - 攻击可行性等级
 * @property {number} value - 风险值
 */
export interface RiskMatrixCell {
    impactRating: ImpactRating;
    attackFeasibilityRating: AttackFeasibilityRating;
    value: number;
}
/**
 * 获取风险矩阵
 *
 * @returns {RiskMatrixCell[]} 风险矩阵
 */
export declare const getRiskMatrix: () => RiskMatrixCell[];
/**
 * 影响等级风险值（Impact Rating Risk Value）
 *
 * @property {ImpactRating} impactRating - 影响等级
 * @property {number} value - 风险值
 */
export interface RiskMatrixImpactRatingRiskValue {
    impactRating: ImpactRating;
    value: number;
}
/**
 * 获取影响等级风险值列表
 *
 * @returns {RiskMatrixImpactRatingRiskValue[]} 影响等级风险值列表
 */
export declare const getRiskMatrixImpactRatingRiskValues: () => RiskMatrixImpactRatingRiskValue[];
/**
 * 攻击可行性等级风险值（Attack Feasibility Rating Risk Value）
 *
 * @property {AttackFeasibilityRating} attackFeasibilityRating - 攻击可行性等级
 * @property {number} value - 风险值
 */
export interface RiskMatrixAttackFeasibilityRatingRiskValue {
    attackFeasibilityRating: AttackFeasibilityRating;
    value: number;
}
/**
 * 获取攻击可行性等级风险值列表
 *
 * @returns {RiskMatrixAttackFeasibilityRatingRiskValue[]} 攻击可行性等级风险值列表
 */
export declare const getRiskMatrixAttackFeasibilityRatingRiskValues: () => RiskMatrixAttackFeasibilityRatingRiskValue[];
/**
 * 获取风险矩阵值
 *
 * @param {ImpactRating} impactRating 影响等级
 * @param {AttackFeasibilityRating} attackFeasibilityRating 攻击可行性等级
 * @returns {number} 风险值
 */
export declare const getRiskMatrixValue: (impactRating: ImpactRating, attackFeasibilityRating: AttackFeasibilityRating) => number;
/**
 * 计算风险矩阵值
 *
 * @param {ImpactRating} impactRating 影响等级
 * @param {AttackFeasibilityRating} attackFeasibilityRating 攻击可行性等级
 * @returns {number} 风险值
 */
export declare const calculateRiskMatrixValue: (impactRating: ImpactRating, attackFeasibilityRating: AttackFeasibilityRating) => number;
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
    name: string;
    code: string;
    description: string;
    relatedDamageScenario?: DamageScenario;
    relatedThreatScenario?: ThreatScenario;
    relatedAttackPath?: AttackPath;
    attackFeasibilityRating?: AttackFeasibilityRating;
    riskValue?: string | number;
    riskTreatmentDecision?: RiskTreatment;
    riskTreatmentDescription?: string;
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
    factor: string;
    severity: RiskLevel;
    impact: ImpactRating;
    likelihood: number;
}
