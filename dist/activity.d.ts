/**
 * 网络安全活动类别（Cybersecurity Activity Category）
 *
 * Distributed - 分布式活动
 * Continual - 持续活动
 */
export type CybersecurityActivityCategory = 'Distributed' | 'Continual';
/**
 * 分布式活动（Distributed Activity）
 *
 * @property {string} supplierCapability - 供应商能力
 * @property {string} requestForQuotation - 需求报价
 * @property {string} alignmentOfResponsibilities - 责任对齐
 */
export interface CybersecurityDistributedActivity {
    supplierCapability: string;
    requestForQuotation: string;
    alignmentOfResponsibilities: string;
}
/**
 * 持续活动（Continual Activity）
 *
 * @property {string} cybersecurityMonitoring - 网络安全监控
 * @property {string} cybersecurityEventEvaluation - 网络安全事件评估
 * @property {string} vulnerabilityAnalysis - 漏洞分析
 * @property {string} vulnerabilityManagement - 漏洞管理
 */
export interface CybersecurityContinualActivity {
    cybersecurityMonitoring: string;
    cybersecurityEventEvaluation: string;
    vulnerabilityAnalysis: string;
    vulnerabilityManagement: string;
}
