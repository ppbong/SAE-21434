/**
 * Cybersecurity Property Options
 */
const CYBERSECURITY_PROPERTY_OPTIONS = [
    { property: 'Confidentiality', short: 'C' },
    { property: 'Integrity', short: 'I' },
    { property: 'Availability', short: 'A' },
    { property: 'Accountability', short: 'Ac', isExtended: true },
    { property: 'Authorization', short: 'Au', isExtended: true },
    { property: 'Non-repudiation', short: 'Nr', isExtended: true },
];
/**
 * Get Cybersecurity Property Options
 *
 * @returns {CybersecurityPropertyOption[]} cybersecurity property options
 */
export const getCybersecurityPropertyOptions = () => {
    return CYBERSECURITY_PROPERTY_OPTIONS;
};
