import { Asset } from './asset';
import { CybersecurityProperty } from './property';
import { AdverseConsequence, ImpactCategory, ImpactRating } from './impact';
import { ThreatScenario } from './threat';
/**
 * 伤害场景（Damage Scenario）
 *
 * @property {string} name 伤害场景名称
 * @property {string} code 伤害场景代码（例如：DS-001）
 * @property {string} description 伤害场景描述
 * @property {Asset} targetAsset 目标资产
 * @property {CybersecurityProperty[]} cybersecurityProperties 网络安全属性
 * @property {AdverseConsequence} adverseConsequence 不良后果
 * @property {ImpactCategory} impactCategory  影响类别
 * @property {ImpactRating} impactRating  影响等级
 * @property {ThreatScenario[]} threatScenarios 威胁场景
 */
export interface DamageScenario {
    name: string;
    code: string;
    description: string;
    targetAsset?: Asset;
    cybersecurityProperties?: CybersecurityProperty[];
    adverseConsequence?: AdverseConsequence;
    impactCategory?: ImpactCategory;
    impactRating?: ImpactRating;
    threatScenarios?: ThreatScenario[];
}
