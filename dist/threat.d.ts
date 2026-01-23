import { DamageScenario } from './damage';
import { AttackPath } from './attack-path';
/**
 * 攻击者类别（Attacker Category）
 *
 * Person - 个人
 * Group - 团体
 * Organization - 组织
 */
export type AttackerCategory = 'Person' | 'Group' | 'Organization';
/**
 * 威胁场景（Threat Scenario）
 *
 * @property {string} name 场景名称
 * @property {string} code 场景代码（例如：TS-001）
 * @property {string} description 场景描述
 * @property {DamageScenario} relatedDamageScenario 相关危害场景
 * @property {AttackerCategory} attackerCategory 攻击者类别
 * @property {string} attackerDescription 攻击者描述
 * @property {AttackPath[]} attackPaths 攻击路径（路径之间互为OR关系）
 * @property {string | number} riskValue 风险值
 */
export interface ThreatScenario {
    name: string;
    code: string;
    description: string;
    relatedDamageScenario?: DamageScenario;
    attackerCategory?: AttackerCategory;
    attackerDescription?: string;
    attackPaths?: AttackPath[];
    riskValue?: string | number;
}
/**
 * 共享威胁场景（Shared Threat Scenario）
 *
 * @property {string} name 场景名称
 * @property {string} globalCode 全局场景代码（例如：G-TS-001）
 * @property {string} description 场景描述
 * @property {DamageScenario} refDamageScenario 参考危害场景
 * @property {AttackerCategory} attackerCategory 攻击者类别
 * @property {string} attackerDescription 攻击者描述
 * @property {AttackPath[]} attackPaths 攻击路径（路径之间互为OR关系）
 * @property {string | number} riskValue 风险值
 */
export interface SharedThreatScenario extends Omit<ThreatScenario, 'code' | 'relatedDamageScenario'> {
    globalCode: string;
    refDamageScenario?: DamageScenario;
}
