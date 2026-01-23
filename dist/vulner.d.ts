import { Asset } from "./asset";
import { AttackPath } from "./attack-path";
import { Cvss3Score } from "./cvss";
/**
 * 漏洞风险等级（Vulnerability Risk Level）
 *
 * Low - 低风险
 * Medium - 中风险
 * High - 高风险
 * Critical - 危急风险
 */
export type VulnerabilityRiskLevel = "Low" | "Medium" | "High" | "Critical";
/**
 * 弱点（Weakness）
 *
 * @property {string} name - 名称
 * @property {string} code - 代码（例如：CWE-001）
 * @property {string} description - 描述
 * @property {Asset} refAsset - 引用资产
 * @property {AttackPath} refAttackPath - 引用攻击路径
 * @property {Cvss3Score} cvssScore - CVSS 3.x 评分
 */
export interface Weakness {
    name: string;
    code: string;
    description: string;
    refAsset?: Asset;
    refAttackPath?: AttackPath;
    cvssScore?: Cvss3Score;
}
/**
 * 漏洞（Vulnerability）
 *
 * @property {string} name - 名称
 * @property {string} code - 代码（例如：CVE-2020-001）
 * @property {string} description - 描述
 * @property {Weakness[]} weaknesses - 弱点列表
 * @property {VulnerabilityRiskLevel} vulnerabilityRiskLevel - 漏洞风险等级
 * @property {string} recommendation - 建议
 */
export interface Vulnerability {
    name: string;
    code: string;
    description: string;
    weaknesses?: Weakness[];
    vulnerabilityRiskLevel?: VulnerabilityRiskLevel;
    recommendation?: string;
}
