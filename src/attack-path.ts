import { ThreatScenario } from "./threat"
import { AttackFeasibilityRating, AttackFeasibilityAssessmentMethodologyShort } from "./attack-feasibility"
import { ImpactCategoryShort } from "./impact"
import { AttackPotentialParameterSelectedValue } from "./attack-potential"
import { AttackExploitabilityScoreValue } from "./attack-exploitability"
import { AttackVector } from "./attack-vector"

/**
 * 攻击节点（Attack Node）
 * 
 * @property {string} name 节点名称
 * @property {string} code 节点代码（例如：AN001）
 * @property {string} description 节点描述
 * @property {boolean} isRoot 是否为根节点
 * @property {boolean} isLeaf 是否为叶节点
 * @property {AttackNode | null} parent 父节点
 * @property {AttackNode[]} children 子节点数组（子节点之间互为AND关系）
 */
export interface AttackNode {
    name: string
    code: string
    description: string
    isRoot: boolean
    isLeaf: boolean
    parent: AttackNode | null
    children: AttackNode[]
}

/**
 * 攻击路径（Attack Path）
 * 
 * @property {string} name 路径名称
 * @property {string} code 路径代码（例如：AP001）
 * @property {string} description 路径描述
 * @property {ThreatScenario} relatedThreatScenario 相关威胁场景
 * @property {AttackNode[]} attackNodes 攻击节点数组（根节点到叶节点的路径）
 * @property {AttackFeasibilityRating | null} attackFeasibilityRating 攻击可行性等级
 * @property {AttackFeasibilityAssessmentMethodologyShort} attackFeasibilityAssessmentMethodologyShort 攻击可行性评估方法
 * @property {AttackPotentialParameterSelectedValue} selectedAttackPotential 选中的攻击潜力参数值
 * @property {AttackExploitabilityScoreValue} selectedAttackExploitability 选中的攻击利用性得分值
 * @property {AttackVector} selectedAttackVector 选中的攻击向量
 * @property {ImpactCategoryShort} impactCategoryShort 影响分类
 * @property {number} riskValue 风险值
 */
export interface AttackPath {
    name: string
    code: string
    description: string
    relatedThreatScenario?: ThreatScenario
    attackNodes: AttackNode[]
    attackFeasibilityRating: AttackFeasibilityRating | null
    attackFeasibilityAssessmentMethodologyShort?: AttackFeasibilityAssessmentMethodologyShort
    selectedAttackPotential?: AttackPotentialParameterSelectedValue
    selectedAttackExploitability?: AttackExploitabilityScoreValue
    selectedAttackVector?: AttackVector
    impactCategoryShort?: ImpactCategoryShort
    riskValue: number
}

/**
 * 获取风险值（Risk Value）
 * 
 * @param impactCategoryShort 影响分类
 * @param riskValue 风险值
 * @returns 风险值字符串（例如：'S:5'）或风险值数字（例如：5）
 */
export const getRiskValue = (impactCategoryShort: ImpactCategoryShort, riskValue: number): string | number => {
    if (impactCategoryShort) {
        return impactCategoryShort + ':' + riskValue
    }
    return riskValue
}
