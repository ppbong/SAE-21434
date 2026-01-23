/**
 * RASIC（Responsible-负责、Accountable-追责、Supporting-支持、Informed-知情、Consulted-咨询）
 */
export type RasicType = 'responsible' | 'accountable' | 'supporting' | 'informed' | 'consulted'

/**
 * RASIC（R-负责、A-追责、S-支持、I-知情、C-咨询）
 */
export type RasicShortType = 'R' | 'A' | 'S' | 'I' | 'C'

/**
 * RASIC 模型
 * @description RASIC 模型是一种用于明确项目角色和责任的工具。
 * @property {boolean} R - 负责
 * @property {boolean} A - 追责
 * @property {boolean} S - 支持
 * @property {boolean} I - 知情
 * @property {boolean} C - 咨询
 */
export interface Rasic {
    R: boolean
    A: boolean
    S: boolean
    I: boolean
    C: boolean
}

/**
 * 保密等级（高度保密、保密、保密并与第三方共享、公开）
 */
export type ConfidentialityLevel = 'highly' | 'confidential' | 'third-party' | 'public'

/**
 * 网络安全接口协议模板（Cybersecurity Interface Agreement Template）
 * @property {string} phase - 阶段
 * @property {string} workProduct - 工作内容
 * @property {string} refDocClause - 参考本标准条款
 * @property {Rasic} supplier - 供应商
 * @property {Rasic} customer - 客户
 * @property {ConfidentialityLevel} levelOfConfidentiality - 保密等级
 * @property {string} comment - 注释
 */
export interface CybersecurityInterfaceAgreementTemplate {
    phase: string
    workProduct: string
    refDocClause: string
    supplier: Rasic
    customer: Rasic
    levelOfConfidentiality: ConfidentialityLevel
    comment: string
}
