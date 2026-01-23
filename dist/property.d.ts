/**
 * 网络安全属性（Cybersecurity Property）
 *
 * Confidentiality - 保密性
 * Integrity - 完整性
 * Availability - 可用性
 */
export type CybersecurityProperty = 'Confidentiality' | 'Integrity' | 'Availability';
/**
 * Cybersecurity Property Short
 *
 * C - Confidentiality（保密性）
 * I - Integrity（完整性）
 * A - Availability（可用性）
 */
export type CybersecurityPropertyShort = 'C' | 'I' | 'A';
/**
 * 网络安全属性扩展（Cybersecurity Property Extended）
 *
 * Accountability - 可问责性
 * Authorization - 授权
 * Non-repudiation - 不可否认性
 */
export type CybersecurityPropertyExtented = 'Accountability' | 'Authorization' | 'Non-repudiation';
/**
 * Cybersecurity Property Extended Short
 *
 * Ac - Accountability（可问责性）
 * Au - Authorization（授权）
 * Nr - Non-repudiation（不可否认性）
 */
export type CybersecurityPropertyExtendedShort = 'Ac' | 'Au' | 'Nr';
/**
 * Cybersecurity Property Option
 *
 * @property {CybersecurityProperty | CybersecurityPropertyExtented} property - cybersecurity property
 * @property {CybersecurityPropertyShort | CybersecurityPropertyExtendedShort} short - cybersecurity property short
 * @property {boolean} isExtended - whether the property is extended
 */
export interface CybersecurityPropertyOption {
    property: CybersecurityProperty | CybersecurityPropertyExtented;
    short: CybersecurityPropertyShort | CybersecurityPropertyExtendedShort;
    isExtended?: boolean;
}
/**
 * Get Cybersecurity Property Options
 *
 * @returns {CybersecurityPropertyOption[]} cybersecurity property options
 */
export declare const getCybersecurityPropertyOptions: () => CybersecurityPropertyOption[];
