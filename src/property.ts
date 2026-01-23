/**
 * 网络安全属性（Cybersecurity Property）
 * 
 * Confidentiality - 保密性
 * Integrity - 完整性
 * Availability - 可用性
 */
export type CybersecurityProperty = 'Confidentiality' | 'Integrity' | 'Availability'

/**
 * Cybersecurity Property Short
 * 
 * C - Confidentiality（保密性）
 * I - Integrity（完整性）
 * A - Availability（可用性）
 */
export type CybersecurityPropertyShort = 'C' | 'I' | 'A'

/**
 * 网络安全属性扩展（Cybersecurity Property Extended）
 * 
 * Accountability - 可问责性
 * Authorization - 授权
 * Non-repudiation - 不可否认性
 */
export type CybersecurityPropertyExtented = 'Accountability' | 'Authorization' | 'Non-repudiation'

/**
 * Cybersecurity Property Extended Short
 * 
 * Ac - Accountability（可问责性）
 * Au - Authorization（授权）
 * Nr - Non-repudiation（不可否认性）
 */
export type CybersecurityPropertyExtendedShort = 'Ac' | 'Au' | 'Nr'

/**
 * Cybersecurity Property Option
 * 
 * @property {CybersecurityProperty | CybersecurityPropertyExtented} property - cybersecurity property
 * @property {CybersecurityPropertyShort | CybersecurityPropertyExtendedShort} short - cybersecurity property short
 * @property {boolean} isExtended - whether the property is extended
 */
export interface CybersecurityPropertyOption {
    property: CybersecurityProperty | CybersecurityPropertyExtented
    short: CybersecurityPropertyShort | CybersecurityPropertyExtendedShort
    isExtended?: boolean
}

/**
 * Cybersecurity Property Options
 */
const CYBERSECURITY_PROPERTY_OPTIONS: CybersecurityPropertyOption[] = [
    { property: 'Confidentiality', short: 'C' },
    { property: 'Integrity', short: 'I' },
    { property: 'Availability', short: 'A' },
    { property: 'Accountability', short: 'Ac', isExtended: true },
    { property: 'Authorization', short: 'Au', isExtended: true },
    { property: 'Non-repudiation', short: 'Nr', isExtended: true },
]

/**
 * Get Cybersecurity Property Options
 * 
 * @returns {CybersecurityPropertyOption[]} cybersecurity property options
 */
export const getCybersecurityPropertyOptions = (): CybersecurityPropertyOption[] => {
    return CYBERSECURITY_PROPERTY_OPTIONS
}
