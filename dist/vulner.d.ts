import { Asset } from "./asset";
import { AttackPath } from "./attack-path";
import { Cvss3Score } from "./cvss";
import { RiskLevel } from "./risk";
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
 * @property {RiskLevel} riskLevel - 风险等级
 * @property {string} recommendation - 建议
 */
export interface Vulnerability {
    name: string;
    code: string;
    description: string;
    weaknesses?: Weakness[];
    riskLevel?: RiskLevel;
    recommendation?: string;
}
