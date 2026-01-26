import { ImpactRating } from "./impact";
import { AttackVector } from "./attack-vector";
/**
 * 网络安全保障等级（Cybersecurity Assurance Level）
 *
 * CAL4 - 高度保障
 * CAL3 - 中等保障
 * CAL2 - 基本保障
 * CAL1 - 最低保障
 * CAL0 - 无保障
 */
export type CybersecurityAssuranceLevel = "CAL4" | "CAL3" | "CAL2" | "CAL1" | "CAL0";
/**
 * 网络安全保障等级矩阵单元格（Cybersecurity Assurance Level Matrix Cell）
 *
 * @property {ImpactRating} impactRating - 影响等级
 * @property {AttackVector} attackVector - 攻击向量
 * @property {CybersecurityAssuranceLevel} level - 网络安全保障等级
 */
export interface CybersecurityAssuranceLevelMatrixCell {
    impactRating: ImpactRating;
    attackVector: AttackVector;
    level: CybersecurityAssuranceLevel;
}
/**
 * 获取网络安全保障等级矩阵
 *
 * @returns 网络安全保障等级矩阵
 */
export declare const getCybersecurityAssuranceLevelMatrix: () => CybersecurityAssuranceLevelMatrixCell[];
/**
 * 获取网络安全保障等级
 *
 * @param impactRating - 影响等级
 * @param attackVector - 攻击向量
 * @returns 网络安全保障等级
 */
export declare const getCybersecurityAssuranceLevel: (impactRating: ImpactRating, attackVector: AttackVector) => CybersecurityAssuranceLevel;
