/**
 * 网络安全生命周期阶段（Cybersecurity Lifecycle Phase）
 * 
 * Concept - 概念阶段
 * Design - 设计阶段
 * Development - 开发阶段
 * Operation - 运营阶段
 * Maintenance - 维护阶段
 * Decommissioning - 退役阶段
 */
export type CybersecurityLifecyclePhase = 'Concept' | 'Design' | 'Development' | 'Operation' | 'Maintenance' | 'Decommissioning'

/**
 * 网络安全保障等级（Cybersecurity Assurance Level）
 * 
 * CAL4 - 高度保障
 * CAL3 - 中等保障
 * CAL2 - 基本保障
 * CAL1 - 最低保障
 * CAL0 - 无保障
 */
export type CybersecurityAssuranceLevel = "CAL4" | "CAL3" | "CAL2" | "CAL1" | "CAL0"

/**
 * 网络安全测试类别（Cybersecurity Testing Category）
 * 
 * Functional Testing - 功能测试
 * Vulnerability Scanning - 漏洞扫描
 * Fuzz Testing - 模糊测试
 * Penetration Testing - 渗透测试   
 */
export type CybersecurityTestingCategory = 'Functional Testing' | 'Vulnerability Scanning' | 'Fuzz Testing' | 'Penetration Testing'
