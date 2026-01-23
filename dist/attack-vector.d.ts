import { AttackFeasibilityRating } from './attack-feasibility';
/**
 * 攻击向量（Attack Vector）
 *
 * Physical - 物理攻击
 * Local - 本地攻击
 * Adjacent - 相邻攻击
 * Network - 网络攻击
 */
export type AttackVector = 'Physical' | 'Local' | 'Adjacent' | 'Network';
/**
 * Attack Vector Short
 *
 * P - Physical（物理攻击）
 * L - Local（本地攻击）
 * A - Adjacent（相邻攻击）
 * N - Network（网络攻击）
 */
export type AttackVectorShort = 'P' | 'L' | 'A' | 'N';
/**
 * Attack Vector Option
 *
 * @property {AttackVector} criteria - Attack Vector
 * @property {AttackVectorShort} short - Attack Vector Short
 */
export interface AttackVectorOption {
    criteria: AttackVector;
    short: AttackVectorShort;
}
/**
 * Get Attack Vector Options
 *
 * @function getAttackVectorOptions
 * @returns {AttackVectorOption[]} Attack Vector Options
 */
export declare const getAttackVectorOptions: () => AttackVectorOption[];
/**
 * Determine Attack Feasibility Rating With Attack Vector
 *
 * @param {AttackVector} attackVector Attack Vector
 * @returns {AttackFeasibilityRating} Attack Feasibility Rating
 */
export declare const determineAttackFeasibilityRatingWithAttackVector: (attackVector: AttackVector) => AttackFeasibilityRating;
