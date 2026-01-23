/**
 * CVSS 3.x Version
 */
export type Cvss3Version = '3.0' | '3.1';
/**
 * CVSS 3.x Base Score Metrics
 *
 * AV: Attack Vector
 * AC: Attack Complexity
 * PR: Privileges Required
 * UI: User Interaction
 * S: Scope
 * C: Confidentiality Impact (3.0) / Confidentiality (3.1)
 * I: Integrity Impact (3.0) / Integrity (3.1)
 * A: Availability Impact (3.0) / Availability (3.1)
 */
export type Cvss3BaseScoreMetrics = 'AV' | 'AC' | 'PR' | 'UI' | 'S' | 'C' | 'I' | 'A';
/**
 * CVSS 3.x Attack Vector Metric Values
 *
 * N: Network
 * A: Adjacent
 * L: Local
 * P: Physical
 */
export type Cvss3AttackVectorMetricValues = 'N' | 'A' | 'L' | 'P';
/**
 * CVSS 3.x Attack Complexity Metric Values
 *
 * L: Low
 * H: High
 */
export type Cvss3AttackComplexityMetricValues = 'L' | 'H';
/**
 * CVSS 3.x Privileges Required Metric Values
 *
 * N: None
 * L: Low
 * H: High
 */
export type Cvss3PrivilegesRequiredMetricValues = 'N' | 'L' | 'H';
/**
 * CVSS 3.x User Interaction Metric Values
 *
 * N: None
 * R: Required
 */
export type Cvss3UserInteractionMetricValues = 'N' | 'R';
/**
 * CVSS 3.x Scope Metric Values
 *
 * U: Unchanged
 * C: Changed
 */
export type Cvss3ScopeMetricValues = 'U' | 'C';
/**
 * CVSS 3.x Impact (Confidentiality, Integrity, Availability) Metric Values
 *
 * N: None
 * L: Low
 * H: High
 */
export type Cvss3ImpactMetricValues = 'N' | 'L' | 'H';
/**
 * CVSS 3.x Temporal Score Metrics
 *
 * E: Exploit Code Maturity
 * RL: Remediation Level
 * RC: Report Confidence
 */
export type Cvss3TemporalScoreMetrics = 'E' | 'RL' | 'RC';
/**
 * CVSS 3.x Exploit Code Maturity Metric Values
 *
 * X: Not Defined
 * U: Unproven
 * P: Proof of Concept
 * F: Functional
 * H: High
 */
export type Cvss3ExploitCodeMaturityMetricValues = 'X' | 'U' | 'P' | 'F' | 'H';
/**
 * CVSS 3.x Remediation Level Metric Values
 *
 * X: Not Defined
 * O: Official Fix
 * T: Temporary Fix
 * W: Workaround
 * U: Unavailable
 */
export type Cvss3RemediationLevelMetricValues = 'X' | 'O' | 'T' | 'W' | 'U';
/**
 * CVSS 3.x Report Confidence Metric Values
 *
 * X: Not Defined
 * U: Unknown
 * R: Reasonable
 * C: Confirmed
 */
export type Cvss3ReportConfidenceMetricValues = 'X' | 'U' | 'R' | 'C';
/**
 * CVSS 3.x Environmental Score Metrics
 *
 * CR: Confidentiality Requirement
 * IR: Integrity Requirement
 * AR: Availability Requirement
 * MAV: Modified Attack Vector
 * MAC: Modified Attack Complexity
 * MPR: Modified Privileges Required
 * MUI: Modified User Interaction
 * MS: Modified Scope
 * MC: Modified Confidentiality Impact (3.0) / Modified Confidentiality (3.1)
 * MI: Modified Integrity Impact (3.0) / Modified Integrity (3.1)
 * MA: Modified Availability Impact (3.0) / Modified Availability (3.1)
 */
export type Cvss3EnvironmentalScoreMetrics = 'CR' | 'IR' | 'AR' | 'MAV' | 'MAC' | 'MPR' | 'MUI' | 'MS' | 'MC' | 'MI' | 'MA';
/**
 * CVSS 3.x Requirement (Confidentiality, Integrity, Availability) Metric Values
 *
 * X: Not Defined
 * L: Low
 * M: Medium
 * H: High
 */
export type Cvss3RequirementMetricValues = 'X' | 'L' | 'M' | 'H';
/**
 * CVSS 3.x Severity
 *
 * None: 0.0
 * Low: >= 0.1
 * Medium: >= 4.0
 * High: >= 7.0
 * Critical: >= 9.0
 */
export type Cvss3Severity = 'None' | 'Low' | 'Medium' | 'High' | 'Critical';
/**
 * CVSS 3.x Base Metrics
 */
export interface Cvss3BaseMetrics {
    attackVector: Cvss3AttackVectorMetricValues;
    attackComplexity: Cvss3AttackComplexityMetricValues;
    privilegesRequired: Cvss3PrivilegesRequiredMetricValues;
    userInteraction: Cvss3UserInteractionMetricValues;
    scope: Cvss3ScopeMetricValues;
    confidentiality: Cvss3ImpactMetricValues;
    integrity: Cvss3ImpactMetricValues;
    availability: Cvss3ImpactMetricValues;
}
/**
 * CVSS 3.0 Base Metrics
 */
export interface Cvss30BaseMetrics extends Omit<Cvss3BaseMetrics, 'confidentiality' | 'integrity' | 'availability'> {
    confidentialityImpact: Cvss3ImpactMetricValues;
    integrityImpact: Cvss3ImpactMetricValues;
    availabilityImpact: Cvss3ImpactMetricValues;
}
/**
 * CVSS 3.1 Base Metrics
 */
export interface Cvss31BaseMetrics extends Cvss3BaseMetrics {
}
/**
 * CVSS 3.x Temporal Metrics
 */
export interface Cvss3TemporalMetrics {
    exploitCodeMaturity: Cvss3ExploitCodeMaturityMetricValues;
    remediationLevel: Cvss3RemediationLevelMetricValues;
    reportConfidence: Cvss3ReportConfidenceMetricValues;
}
/**
 * CVSS 3.0 Temporal Metrics
 */
export interface Cvss30TemporalMetrics extends Cvss3TemporalMetrics {
}
/**
 * CVSS 3.1 Temporal Metrics
 */
export interface Cvss31TemporalMetrics extends Cvss3TemporalMetrics {
}
/**
 * CVSS 3.x Environmental Metrics
 */
export interface Cvss3EnvironmentalMetrics {
    confidentialityRequirement: Cvss3RequirementMetricValues;
    integrityRequirement: Cvss3RequirementMetricValues;
    availabilityRequirement: Cvss3RequirementMetricValues;
    modifiedAttackVector: Cvss3AttackVectorMetricValues;
    modifiedAttackComplexity: Cvss3AttackComplexityMetricValues;
    modifiedPrivilegesRequired: Cvss3PrivilegesRequiredMetricValues;
    modifiedUserInteraction: Cvss3UserInteractionMetricValues;
    modifiedScope: Cvss3ScopeMetricValues;
    modifiedConfidentiality: Cvss3ImpactMetricValues;
    modifiedIntegrity: Cvss3ImpactMetricValues;
    modifiedAvailability: Cvss3ImpactMetricValues;
}
/**
 * CVSS 3.0 Environmental Metrics
 */
export interface Cvss30EnvironmentalMetrics extends Omit<Cvss3EnvironmentalMetrics, 'modifiedConfidentiality' | 'modifiedIntegrity' | 'modifiedAvailability'> {
    modifiedConfidentialityImpact: Cvss3ImpactMetricValues;
    modifiedIntegrityImpact: Cvss3ImpactMetricValues;
    modifiedAvailabilityImpact: Cvss3ImpactMetricValues;
}
/**
 * CVSS 3.1 Environmental Metrics
 */
export interface Cvss31EnvironmentalMetrics extends Cvss3EnvironmentalMetrics {
}
/**
 * CVSS 3.x Base Score
 */
export interface Cvss3BaseScore {
    value: number;
    severity: Cvss3Severity;
    baseMetrics: Cvss3BaseMetrics;
    vectorString: string;
}
/**
 * CVSS 3.0 Base Score
 */
export interface Cvss30BaseScore extends Omit<Cvss3BaseScore, 'baseMetrics'> {
    baseMetrics: Cvss30BaseMetrics;
}
/**
 * CVSS 3.1 Base Score
 */
export interface Cvss31BaseScore extends Omit<Cvss3BaseScore, 'baseMetrics'> {
    baseMetrics: Cvss31BaseMetrics;
}
/**
 * CVSS 3.x Temporal Score
 */
export interface Cvss3TemporalScore {
    value: number;
    severity: Cvss3Severity;
    temporalMetrics: Cvss3TemporalMetrics;
    vectorString: string;
}
/**
 * CVSS 3.0 Temporal Score
 */
export interface Cvss30TemporalScore extends Omit<Cvss3TemporalScore, 'temporalMetrics'> {
    temporalMetrics: Cvss30TemporalMetrics;
}
/**
 * CVSS 3.1 Temporal Score
 */
export interface Cvss31TemporalScore extends Omit<Cvss3TemporalScore, 'temporalMetrics'> {
    temporalMetrics: Cvss31TemporalMetrics;
}
/**
 * CVSS 3.x Environmental Score
 */
export interface Cvss3EnvironmentalScore {
    value: number;
    severity: Cvss3Severity;
    environmentalMetrics: Cvss3EnvironmentalMetrics;
    vectorString: string;
}
/**
 * CVSS 3.0 Environmental Score
 */
export interface Cvss30EnvironmentalScore extends Omit<Cvss3EnvironmentalScore, 'environmentalMetrics'> {
    environmentalMetrics: Cvss30EnvironmentalMetrics;
}
/**
 * CVSS 3.1 Environmental Score
 */
export interface Cvss31EnvironmentalScore extends Omit<Cvss3EnvironmentalScore, 'environmentalMetrics'> {
    environmentalMetrics: Cvss31EnvironmentalMetrics;
}
/**
 * CVSS 3.x Score
 */
export interface Cvss3Score {
    version: Cvss3Version;
    baseScore: Cvss3BaseScore;
    temporalScore: Cvss3TemporalScore;
    environmentalScore: Cvss3EnvironmentalScore;
    overallScore: number;
    overallSeverity: Cvss3Severity;
    vectorString: string;
}
/**
 * The CVSS vector string parse result
 * @property {Cvss3Version} version The CVSS version
 * @property {Cvss3BaseMetrics} baseMetrics The CVSS base metrics
 * @property {Cvss3TemporalMetrics} temporalMetrics The CVSS temporal metrics
 * @property {Cvss3EnvironmentalMetrics} environmentalMetrics The CVSS environmental metrics
 */
export interface ParseVectorStringResult {
    version: Cvss3Version;
    baseMetrics: Cvss3BaseMetrics;
    temporalMetrics: Cvss3TemporalMetrics;
    environmentalMetrics: Cvss3EnvironmentalMetrics;
}
/**
 * Parse the CVSS vector string and return the parsed metrics
 * @param {string} vectorString The CVSS vector string to parse
 * @returns {ParseVectorStringResult} The parsed metrics
 * @throws {Error} If the vector string is invalid or missing required metrics
 */
export declare const parseVectorString: (vectorString: string) => ParseVectorStringResult;
/**
 * Calculate the CVSS impact score
 * @param {string} confidentiality The confidentiality metric value
 * @param {string} integrity The integrity metric value
 * @param {string} availability The availability metric value
 * @param {string} scope The scope metric value
 * @returns {number} The CVSS impact score
 */
export declare const calculateImpact: (confidentiality: string, integrity: string, availability: string, scope: string) => number;
/**
 * Calculate the CVSS exploitability score
 * @param {string} attackVector The attack vector metric value
 * @param {string} attackComplexity The attack complexity metric value
 * @param {string} privilegesRequired The privileges required metric value
 * @param {string} userInteraction The user interaction metric value
 * @param {string} scope The scope metric value
 * @returns {number} The CVSS exploitability score
 */
export declare const calculateExploitability: (attackVector: string, attackComplexity: string, privilegesRequired: string, userInteraction: string, scope: string) => number;
/**
 * Round up the value to the nearest 0.1
 * @param {number} value The value to round up
 * @returns {number} The rounded up value
 */
export declare const roundUp: (value: number) => number;
/**
 * Calculate the CVSS base score
 * @param {Cvss3BaseMetrics} baseMetrics The CVSS 3.x base metrics
 * @returns {number} The CVSS base score
 */
export declare const calculateBaseScore: (baseMetrics: Cvss3BaseMetrics) => number;
/**
 * Calculate the CVSS temporal score
 * @param {Cvss3TemporalMetrics} temporalMetrics The CVSS 3.x temporal metrics
 * @param {number} baseScore The CVSS base score
 * @returns {number} The CVSS temporal score
 */
export declare const calculateTemporalScore: (temporalMetrics: Cvss3TemporalMetrics, baseScore: number) => number;
/**
 * Calculate the CVSS environmental score
 * @param {Cvss3EnvironmentalMetrics} environmentalMetrics The CVSS 3.x environmental metrics
 * @param {Cvss3TemporalMetrics} temporalMetrics The CVSS 3.x temporal metrics
 * @param {Cvss3Version} version The CVSS version
 * @returns {number} The CVSS environmental score
 */
export declare const calculateEnvironmentalScore: (environmentalMetrics: Cvss3EnvironmentalMetrics, temporalMetrics: Cvss3TemporalMetrics, version: Cvss3Version) => number;
/**
 * Get the CVSS 3.x severity from the score
 * @param {number} score The CVSS 3.x score
 * @returns {Cvss3Severity} The CVSS 3.x severity
 */
export declare const getSeverity: (score: number) => Cvss3Severity;
/**
 * Check if the CVSS 3.x vector string is valid
 * @param {string} vectorString The CVSS 3.x vector string
 * @returns {boolean} True if the vector string is valid, false otherwise
 */
export declare const isValidVectorString: (vectorString: string) => boolean;
/**
 * Calculate the CVSS 3.x score from the vector string
 * @param {string} vectorString The CVSS 3.x vector string
 * @returns {Cvss3Score} The CVSS 3.x score
 */
export declare const calculateScore: (vectorString: string) => Cvss3Score;
