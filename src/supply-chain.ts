import { RiskFactor, RiskLevel } from "./risk"
import { CybersecurityInterfaceAgreementTemplate } from './rasic'

/**
 * 供应商类别（Supplier Category）
 * 
 * Hardware Supplier - 硬件供应商
 * Software Supplier - 软件供应商
 * Service Provider - 服务提供方
 * Component Supplier - 组件供应商
 * Raw-Material Supplier - 原材料供应商
 */
export type SupplierCategory = 'Hardware Supplier' | 'Software Supplier' | 'Service Provider' | 'Component Supplier' | 'Raw-Material Supplier'

/**
 * 供应商类别缩写（Supplier Category Short）
 * 
 * HS - Hardware Supplier（硬件供应商）
 * SS - Software Supplier（软件供应商）
 * SP - Service Provider（服务提供方）
 * CS - Component Supplier（组件供应商）
 * RMS - Raw-Material Supplier（原材料供应商）
 */
export type SupplierCategoryShort = 'HS' | 'SS' | 'SP' | 'CS' | 'RMS'

/**
 * 供应商类别选项（Supplier Category Option）
 * 
 * @property {SupplierCategory} category - 供应商类别
 * @property {SupplierCategoryShort} short - 供应商类别缩写
 */
export interface SupplierCategoryOption {
    category: SupplierCategory
    short: SupplierCategoryShort
}

/**
 * 供应商类别选项列表（Supplier Category Option List）
 */
const SUPPLIER_CATEGORY_OPTIONS: SupplierCategoryOption[] = [
    { category: 'Hardware Supplier', short: 'HS' },
    { category: 'Software Supplier', short: 'SS' },
    { category: 'Service Provider', short: 'SP' },
    { category: 'Component Supplier', short: 'CS' },
    { category: 'Raw-Material Supplier', short: 'RMS' },
]

/**
 * 获取供应商类别选项列表（Get Supplier Category Option List）
 * 
 * @returns 供应商类别选项列表
 */
export const getSupplierCategoryOptions = (): SupplierCategoryOption[] => {
    return SUPPLIER_CATEGORY_OPTIONS
}

/**
 * 供应商主要等级（Supplier Primary Level）
 * 
 * OEM - 原始设备制造商（Original Equipment Manufacturer）
 * Tier-1 - 一级供应商（Tier-1 Supplier）
 * Tier-2 - 二级供应商（Tier-2 Supplier）
 * Tier-3 - 三级供应商（Tier-3 Supplier）
 * Tier-4 - 四级供应商（Tier-4 Supplier）
 */
export type SupplierPrimaryLevel = 'OEM' | 'Tier-1' | 'Tier-2' | 'Tier-3' | 'Tier-4'

/**
 * 供应商状态（Supplier Status）
 * 
 * Candidate - 候选供应商
 * Active - 活跃供应商
 * Suspended - 暂停供应商
 * Inactive - 不活跃供应商
 */
export type SupplierStatus = 'Candidate' | 'Active' | 'Suspended' | 'Inactive'

/**
 * 供应商能力证据类别（Supplier Capability Evidence Category）
 * 
 * Development Best Practice - 开发阶段最佳实践
 * Post Development Best Practice - 后开发阶段最佳实践
 * Governance Best Practice - 治理最佳实践
 * Quality Best Practice - 质量最佳实践
 * Information Security Best Practice - 信息安全最佳实践
 * Continual Cybersecurity Activity - 持续网络安全活动
 * Cybersecurity Incident Response - 网络安全事件响应
 */
export type SupplierCapabilityEvidenceCategory = 
    | 'Development Best Practice'
    | 'Post Development Best Practice'
    | 'Governance Best Practice'
    | 'Quality Best Practice'
    | 'Information Security Best Practice'
    | 'Continual Cybersecurity Activity'
    | 'Cybersecurity Incident Response'
    | 'Other'

/**
 * 供应商能力证据（Supplier Capability Evidence）
 * 
 * @property {SupplierCapabilityEvidenceCategory} category - 证据类别
 * @property {string} evidence - 证据
 * @property {string} refDocument - 参考文档（可选）
 * @property {string} description - 证据描述（可选）
 */
export interface SupplierCapabilityEvidence {
    category: SupplierCapabilityEvidenceCategory
    evidence: string
    refDocument?: string
    description?: string
}

/**
 * 供应商能力（Supplier Capability）
 * 
 * @property {string} capability - 能力
 * @property {number} maturityLevel - 能力成熟度等级
 * @property {SupplierCapabilityEvidence[]} evidences - 证据列表
 */
export interface SupplierCapability {
    capability: string
    maturityLevel: number
    evidences: SupplierCapabilityEvidence[]
}

/**
 * 供应商风险评估（Supplier Risk Assessment）
 * 
 * @property {RiskLevel} riskLevel - 风险等级
 * @property {RiskFactor[]} riskFactors - 风险因子列表
 * @property {string[]} mitigationMeasures - 缓解措施列表
 */
export interface SupplierRiskAssessment {
    riskLevel: RiskLevel
    riskFactors: RiskFactor[]
    mitigationMeasures: string[]
}

/**
 * 供应商绩效（Supplier Performance）
 * 
 * @property {string} metric - 绩效指标
 * @property {number} value - 指标值
 * @property {number} target - 目标值
 * @property {string[]} trends - 趋势（可选）
 */
export interface SupplierPerformance {
    metric: string
    value: number
    target: number
    trends: string[]
}

/**
 * 供应商需求报价（Supplier Request for Quotation）
 * 
 * @property {string} request - 需求描述
 * @property {CybersecurityInterfaceAgreementTemplate[]} responsibilities - 安全责任列表
 * @property {string[]} goals - 安全目标列表
 * @property {string[]} requirements - 安全需求列表
 */
export interface SupplierRequestForQuotation {
    request: string
    responsibilities: CybersecurityInterfaceAgreementTemplate[]
    goals: string[]
    requirements: string[]
}

/**
 * 供应商联系人信息（Supplier Contact Information）
 * 
 * @property {string} name - 联系人姓名
 * @property {string} email - 联系人邮箱
 * @property {string} phone - 联系人电话
 * @property {string} address - 联系人地址
 * @property {string} department - 联系人部门（可选）
 */
export interface SupplierContactInformation {
    name: string
    email: string
    phone: string
    address: string
    department?: string
}

/**
 * 供应商（Supplier）
 * 
 * @property {string} name - 供应商名称
 * @property {string} code - 供应商代码（例如：Tier-001）
 * @property {SupplierCategory} category - 供应商类别
 * @property {SupplierPrimaryLevel} level - 供应商等级
 * @property {SupplierCapability[]} capabilities - 能力列表
 * @property {SupplierRiskAssessment} riskAssessment - 风险评估
 * @property {SupplierPerformance[]} performance - 绩效列表
 * @property {SupplierRequestForQuotation} requestForQuotation - 需求报价
 * @property {SupplierContactInformation[]} contact - 联系人列表
 * @property {SupplierStatus} status - 状态
 * @property {Supplier[]} nextTierSuppliers - 下一级供应商列表
 */
export interface Supplier {
    name: string
    code: string
    category: SupplierCategory
    level: SupplierPrimaryLevel
    capabilities: SupplierCapability[]
    riskAssessment: SupplierRiskAssessment
    performance: SupplierPerformance[]
    requestForQuotation: SupplierRequestForQuotation
    contact: SupplierContactInformation[]
    status: SupplierStatus
    nextTierSuppliers: Supplier[]
}

/**
 * 供应链（Supply Chain）
 * 
 * @property {Supplier[]} suppliers - 供应商列表
 */
export interface SupplyChain {
    suppliers: Supplier[]
}
