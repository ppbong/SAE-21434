/**
 * CVSS 3.x Version
 */
export type Cvss3Version = '3.0' | '3.1'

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
export type Cvss3BaseScoreMetrics = 'AV' | 'AC' | 'PR' | 'UI' | 'S' | 'C' | 'I' | 'A'

/**
 * CVSS 3.x Attack Vector Metric Values
 * 
 * N: Network
 * A: Adjacent
 * L: Local
 * P: Physical
 */
export type Cvss3AttackVectorMetricValues = 'N' | 'A' | 'L' | 'P'

/**
 * CVSS 3.x Attack Complexity Metric Values
 * 
 * L: Low
 * H: High
 */
export type Cvss3AttackComplexityMetricValues = 'L' | 'H'

/**
 * CVSS 3.x Privileges Required Metric Values
 * 
 * N: None
 * L: Low
 * H: High
 */
export type Cvss3PrivilegesRequiredMetricValues = 'N' | 'L' | 'H'

/**
 * CVSS 3.x User Interaction Metric Values
 * 
 * N: None
 * R: Required
 */
export type Cvss3UserInteractionMetricValues = 'N' | 'R'

/**
 * CVSS 3.x Scope Metric Values
 * 
 * U: Unchanged
 * C: Changed
 */
export type Cvss3ScopeMetricValues = 'U' | 'C'

/**
 * CVSS 3.x Impact (Confidentiality, Integrity, Availability) Metric Values
 * 
 * N: None
 * L: Low
 * H: High
 */
export type Cvss3ImpactMetricValues = 'N' | 'L' | 'H'

/**
 * CVSS 3.x Temporal Score Metrics
 * 
 * E: Exploit Code Maturity
 * RL: Remediation Level
 * RC: Report Confidence
 */
export type Cvss3TemporalScoreMetrics = 'E' | 'RL' | 'RC'

/**
 * CVSS 3.x Exploit Code Maturity Metric Values
 * 
 * X: Not Defined
 * U: Unproven
 * P: Proof of Concept
 * F: Functional
 * H: High
 */
export type Cvss3ExploitCodeMaturityMetricValues = 'X' | 'U' | 'P' | 'F' | 'H'

/**
 * CVSS 3.x Remediation Level Metric Values
 * 
 * X: Not Defined
 * O: Official Fix
 * T: Temporary Fix
 * W: Workaround
 * U: Unavailable
 */
export type Cvss3RemediationLevelMetricValues = 'X' | 'O' | 'T' | 'W' | 'U'

/**
 * CVSS 3.x Report Confidence Metric Values
 * 
 * X: Not Defined
 * U: Unknown
 * R: Reasonable
 * C: Confirmed
 */
export type Cvss3ReportConfidenceMetricValues = 'X' | 'U' | 'R' | 'C'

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
export type Cvss3EnvironmentalScoreMetrics = 'CR' | 'IR' | 'AR' | 'MAV' | 'MAC' | 'MPR' | 'MUI' | 'MS' | 'MC' | 'MI' | 'MA'

/**
 * CVSS 3.x Requirement (Confidentiality, Integrity, Availability) Metric Values
 * 
 * X: Not Defined
 * L: Low
 * M: Medium
 * H: High
 */
export type Cvss3RequirementMetricValues = 'X' | 'L' | 'M' | 'H'

/**
 * CVSS 3.x Severity
 * 
 * None: 0.0
 * Low: >= 0.1
 * Medium: >= 4.0
 * High: >= 7.0
 * Critical: >= 9.0
 */
export type Cvss3Severity = 'None' | 'Low' | 'Medium' | 'High' | 'Critical'

/**
 * CVSS 3.x Base Metrics
 */
export interface Cvss3BaseMetrics {
    attackVector: Cvss3AttackVectorMetricValues
    attackComplexity: Cvss3AttackComplexityMetricValues
    privilegesRequired: Cvss3PrivilegesRequiredMetricValues
    userInteraction: Cvss3UserInteractionMetricValues
    scope: Cvss3ScopeMetricValues
    confidentiality: Cvss3ImpactMetricValues
    integrity: Cvss3ImpactMetricValues
    availability: Cvss3ImpactMetricValues
}

/**
 * CVSS 3.0 Base Metrics
 */
export interface Cvss30BaseMetrics extends Omit<Cvss3BaseMetrics, 'confidentiality' | 'integrity' | 'availability'> {
    confidentialityImpact: Cvss3ImpactMetricValues
    integrityImpact: Cvss3ImpactMetricValues
    availabilityImpact: Cvss3ImpactMetricValues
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
    exploitCodeMaturity: Cvss3ExploitCodeMaturityMetricValues
    remediationLevel: Cvss3RemediationLevelMetricValues
    reportConfidence: Cvss3ReportConfidenceMetricValues
}

/**
 * CVSS 3.0 Temporal Metrics
 */
export interface Cvss30TemporalMetrics extends Cvss3TemporalMetrics {}

/**
 * CVSS 3.1 Temporal Metrics
 */
export interface Cvss31TemporalMetrics extends Cvss3TemporalMetrics {}

/**
 * CVSS 3.x Environmental Metrics
 */
export interface Cvss3EnvironmentalMetrics {
    confidentialityRequirement: Cvss3RequirementMetricValues
    integrityRequirement: Cvss3RequirementMetricValues
    availabilityRequirement: Cvss3RequirementMetricValues
    modifiedAttackVector: Cvss3AttackVectorMetricValues
    modifiedAttackComplexity: Cvss3AttackComplexityMetricValues
    modifiedPrivilegesRequired: Cvss3PrivilegesRequiredMetricValues
    modifiedUserInteraction: Cvss3UserInteractionMetricValues
    modifiedScope: Cvss3ScopeMetricValues
    modifiedConfidentiality: Cvss3ImpactMetricValues
    modifiedIntegrity: Cvss3ImpactMetricValues
    modifiedAvailability: Cvss3ImpactMetricValues
}

/**
 * CVSS 3.0 Environmental Metrics
 */
export interface Cvss30EnvironmentalMetrics extends Omit<Cvss3EnvironmentalMetrics, 'modifiedConfidentiality' | 'modifiedIntegrity' | 'modifiedAvailability'> {
    modifiedConfidentialityImpact: Cvss3ImpactMetricValues
    modifiedIntegrityImpact: Cvss3ImpactMetricValues
    modifiedAvailabilityImpact: Cvss3ImpactMetricValues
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
    value: number
    severity: Cvss3Severity
    baseMetrics: Cvss3BaseMetrics
    vectorString: string
}

/**
 * CVSS 3.0 Base Score
 */
export interface Cvss30BaseScore extends Omit<Cvss3BaseScore, 'baseMetrics'> {
    baseMetrics: Cvss30BaseMetrics
}

/**
 * CVSS 3.1 Base Score
 */
export interface Cvss31BaseScore extends Omit<Cvss3BaseScore, 'baseMetrics'> {
    baseMetrics: Cvss31BaseMetrics
}

/**
 * CVSS 3.x Temporal Score
 */
export interface Cvss3TemporalScore {
    value: number
    severity: Cvss3Severity
    temporalMetrics: Cvss3TemporalMetrics
    vectorString: string
}

/**
 * CVSS 3.0 Temporal Score
 */
export interface Cvss30TemporalScore extends Omit<Cvss3TemporalScore, 'temporalMetrics'> {
    temporalMetrics: Cvss30TemporalMetrics
}

/**
 * CVSS 3.1 Temporal Score
 */
export interface Cvss31TemporalScore extends Omit<Cvss3TemporalScore, 'temporalMetrics'> {
    temporalMetrics: Cvss31TemporalMetrics
}

/**
 * CVSS 3.x Environmental Score
 */
export interface Cvss3EnvironmentalScore {
    value: number
    severity: Cvss3Severity
    environmentalMetrics: Cvss3EnvironmentalMetrics
    vectorString: string
}

/**
 * CVSS 3.0 Environmental Score
 */
export interface Cvss30EnvironmentalScore extends Omit<Cvss3EnvironmentalScore, 'environmentalMetrics'> {
    environmentalMetrics: Cvss30EnvironmentalMetrics
}

/**
 * CVSS 3.1 Environmental Score
 */
export interface Cvss31EnvironmentalScore extends Omit<Cvss3EnvironmentalScore, 'environmentalMetrics'> {
    environmentalMetrics: Cvss31EnvironmentalMetrics
}

/**
 * CVSS 3.x Score
 */
export interface Cvss3Score {
    version: Cvss3Version
    baseScore: Cvss3BaseScore
    temporalScore: Cvss3TemporalScore
    environmentalScore: Cvss3EnvironmentalScore
    overallScore: number
    overallSeverity: Cvss3Severity
    vectorString: string
}

/**
 * CVSS 3.x Attack Vector Scores
 */
const ATTACK_VECTOR_SCORES = {
    N: 0.85,
    A: 0.62,
    L: 0.55,
    P: 0.27
}

/**
 * CVSS 3.x Attack Complexity Scores
 */
const ATTACK_COMPLEXITY_SCORES = {
    L: 0.77,
    H: 0.44
}

/**
 * CVSS 3.x Privileges Required Scores
 */
const PRIVILEGES_REQUIRED_SCORES = {
    N: {
        U: 0.85,
        C: 0.85
    },
    L: {
        U: 0.62,
        C: 0.68
    },
    H: {
        U: 0.27,
        C: 0.5
    }
}

/**
 * CVSS 3.x User Interaction Scores
 */
const USER_INTERACTION_SCORES = {
    N: 0.85,
    R: 0.62
}

/**
 * CVSS 3.x Scope Scores
 */
const SCOPE_SCORES = {
    U: false,
    C: true
}

/**
 * CVSS 3.x Impact Scores
 */
const IMPACT_SCORES = {
    N: 0.0,
    L: 0.22,
    M: 0.56,
    H: 0.91
}

/**
 * CVSS 3.x Exploit Code Maturity Scores
 */
const EXPLOIT_CODE_MATURITY_SCORES = {
    X: 1.0,
    U: 0.91,
    P: 0.94,
    F: 0.97,
    H: 1.0
}

/**
 * CVSS 3.x Remediation Level Scores
 */
const REMEDIATION_LEVEL_SCORES = {
    X: 1.0,
    O: 0.95,
    T: 0.96,
    W: 0.97,
    U: 1.0
}

/**
 * CVSS 3.x Report Confidence Scores
 */
const REPORT_CONFIDENCE_SCORES = {
    X: 1.0,
    U: 0.92,
    R: 0.96,
    C: 1.0
}

/**
 * CVSS 3.x Requirement Scores
 */
const REQUIREMENT_SCORES = {
    X: 1.0,
    L: 0.5,
    M: 1.0,
    H: 1.5
}

/**
 * Check if the metric pairs are missing any of the required metrics
 * @param {string[]} metricPairs The metric pairs to check
 * @param {string[]} requiredMetrics The required metrics
 * @returns {boolean} True if the metric pairs are missing any of the required metrics, false otherwise
 */
const isMissingRequiredMetrics = (metricPairs: string[], requiredMetrics: string[]): boolean => {
    const metricNames = metricPairs.map(metricPair => metricPair.split(':')[0])
    return requiredMetrics.some(requiredMetric => !metricNames.includes(requiredMetric))
}

/**
 * Extract the value of a metric from the metric pairs
 * @param {string[]} metricPairs The metric pairs to extract the value from
 * @param {string} metricName The name of the metric to extract the value for
 * @param {string} defaultValue The default value to return if the metric is not found
 * @returns {string} The value of the metric, or the default value if the metric is not found
 */
const extractMetricsValue = (metricPairs: string[], metricName: string, defaultValue?: string): string => {
    const matchKey = metricName + ':'
    return metricPairs.find(metricPair => metricPair.startsWith(matchKey))?.split(':')[1] || defaultValue || ''
}

/**
 * The CVSS vector string parse result
 * @property {Cvss3Version} version The CVSS version
 * @property {Cvss3BaseMetrics} baseMetrics The CVSS base metrics
 * @property {Cvss3TemporalMetrics} temporalMetrics The CVSS temporal metrics
 * @property {Cvss3EnvironmentalMetrics} environmentalMetrics The CVSS environmental metrics
 */
export interface ParseVectorStringResult {
    version: Cvss3Version
    baseMetrics: Cvss3BaseMetrics
    temporalMetrics: Cvss3TemporalMetrics
    environmentalMetrics: Cvss3EnvironmentalMetrics
}

/**
 * Parse the CVSS vector string and return the parsed metrics
 * @param {string} vectorString The CVSS vector string to parse
 * @returns {ParseVectorStringResult} The parsed metrics
 * @throws {Error} If the vector string is invalid or missing required metrics
 */
export const parseVectorString = (vectorString: string): ParseVectorStringResult => {
    const vectorRegex = /^CVSS:([0-9]\.[0-9])\/(.*)$/
    const match = vectorString.match(vectorRegex)

    if (!match) {
        throw new Error('Invalid CVSS vector string format')
    }

    const version = match[1] as Cvss3Version
    const metricsString = match[2]
    const metricsPairs = metricsString?.split('/') || []

    const requiredMetrics = ['AV', 'AC', 'PR', 'UI', 'S', 'C', 'I', 'A']
    if (isMissingRequiredMetrics(metricsPairs, requiredMetrics)) {
        throw new Error('Missing required CVSS base metrics')
    }

    const baseMetrics: Cvss3BaseMetrics = {
        attackVector: extractMetricsValue(metricsPairs, 'AV') as Cvss3AttackVectorMetricValues,
        attackComplexity: extractMetricsValue(metricsPairs, 'AC') as Cvss3AttackComplexityMetricValues,
        privilegesRequired: extractMetricsValue(metricsPairs, 'PR') as Cvss3PrivilegesRequiredMetricValues,
        userInteraction: extractMetricsValue(metricsPairs, 'UI') as Cvss3UserInteractionMetricValues,
        scope: extractMetricsValue(metricsPairs, 'S') as Cvss3ScopeMetricValues,
        confidentiality: extractMetricsValue(metricsPairs, 'C') as Cvss3ImpactMetricValues,
        integrity: extractMetricsValue(metricsPairs, 'I') as Cvss3ImpactMetricValues,
        availability: extractMetricsValue(metricsPairs, 'A') as Cvss3ImpactMetricValues
    }

    const temporalMetrics: Cvss3TemporalMetrics = {
        exploitCodeMaturity: extractMetricsValue(metricsPairs, 'E', 'X') as Cvss3ExploitCodeMaturityMetricValues,
        remediationLevel: extractMetricsValue(metricsPairs, 'RL', 'X') as Cvss3RemediationLevelMetricValues,
        reportConfidence: extractMetricsValue(metricsPairs, 'RC', 'X') as Cvss3ReportConfidenceMetricValues
    }

    const environmentalMetrics: Cvss3EnvironmentalMetrics = {
        confidentialityRequirement: extractMetricsValue(metricsPairs, 'CR', 'X') as Cvss3RequirementMetricValues,
        integrityRequirement: extractMetricsValue(metricsPairs, 'IR', 'X') as Cvss3RequirementMetricValues,
        availabilityRequirement: extractMetricsValue(metricsPairs, 'AR', 'X') as Cvss3RequirementMetricValues,
        modifiedAttackVector: extractMetricsValue(metricsPairs, 'MAV', baseMetrics.attackVector) as Cvss3AttackVectorMetricValues,
        modifiedAttackComplexity: extractMetricsValue(metricsPairs, 'MAC', baseMetrics.attackComplexity) as Cvss3AttackComplexityMetricValues,
        modifiedPrivilegesRequired: extractMetricsValue(metricsPairs, 'MPR', baseMetrics.privilegesRequired) as Cvss3PrivilegesRequiredMetricValues,
        modifiedUserInteraction: extractMetricsValue(metricsPairs, 'MUI', baseMetrics.userInteraction) as Cvss3UserInteractionMetricValues,
        modifiedScope: extractMetricsValue(metricsPairs, 'MS', baseMetrics.scope) as Cvss3ScopeMetricValues,
        modifiedConfidentiality: extractMetricsValue(metricsPairs, 'MC', baseMetrics.confidentiality) as Cvss3ImpactMetricValues,
        modifiedIntegrity: extractMetricsValue(metricsPairs, 'MI', baseMetrics.integrity) as Cvss3ImpactMetricValues,
        modifiedAvailability: extractMetricsValue(metricsPairs, 'MA', baseMetrics.availability) as Cvss3ImpactMetricValues
    }

    return {
        version,
        baseMetrics,
        temporalMetrics,
        environmentalMetrics
    }
}

/**
 * Calculate the CVSS impact score
 * @param {string} confidentiality The confidentiality metric value
 * @param {string} integrity The integrity metric value
 * @param {string} availability The availability metric value
 * @param {string} scope The scope metric value
 * @returns {number} The CVSS impact score
 */
export const calculateImpact = (confidentiality: string, integrity: string, availability: string, scope: string): number => {
    const C = IMPACT_SCORES[confidentiality as keyof typeof IMPACT_SCORES]
    const I = IMPACT_SCORES[integrity as keyof typeof IMPACT_SCORES]
    const A = IMPACT_SCORES[availability as keyof typeof IMPACT_SCORES]
    const isScopeChanged = SCOPE_SCORES[scope as keyof typeof SCOPE_SCORES]

    const impactSubScore = 1 - (1 - C) * (1 - I) * (1 - A)

    if (isScopeChanged) {
        return 7.52 * (impactSubScore - 0.029) - 3.25 * Math.pow(impactSubScore - 0.02, 15)
    } else {
        return 6.42 * impactSubScore
    }
}

/**
 * Calculate the CVSS exploitability score
 * @param {string} attackVector The attack vector metric value
 * @param {string} attackComplexity The attack complexity metric value
 * @param {string} privilegesRequired The privileges required metric value
 * @param {string} userInteraction The user interaction metric value
 * @param {string} scope The scope metric value
 * @returns {number} The CVSS exploitability score
 */
export const calculateExploitability = (attackVector: string, attackComplexity: string, privilegesRequired: string, userInteraction: string, scope: string): number => {
    const AV = ATTACK_VECTOR_SCORES[attackVector as keyof typeof ATTACK_VECTOR_SCORES]
    const AC = ATTACK_COMPLEXITY_SCORES[attackComplexity as keyof typeof ATTACK_COMPLEXITY_SCORES]
    const _PR = PRIVILEGES_REQUIRED_SCORES[privilegesRequired as keyof typeof PRIVILEGES_REQUIRED_SCORES]
    const UI = USER_INTERACTION_SCORES[userInteraction as keyof typeof USER_INTERACTION_SCORES]
    const isScopeChanged = SCOPE_SCORES[scope as keyof typeof SCOPE_SCORES]

    const PR = isScopeChanged ? _PR.C : _PR.U

    return 8.22 * AV * AC * PR * UI
}

/**
 * Round up the value to the nearest 0.1
 * @param {number} value The value to round up
 * @returns {number} The rounded up value
 */
export const roundUp = (value: number): number => {
    return Math.ceil(value * 10) / 10
}

/**
 * Calculate the CVSS base score
 * @param {Cvss3BaseMetrics} baseMetrics The CVSS 3.x base metrics
 * @returns {number} The CVSS base score
 */
export const calculateBaseScore = (baseMetrics: Cvss3BaseMetrics): number => {
    const { attackVector, attackComplexity, privilegesRequired, userInteraction, scope, confidentiality, integrity, availability } = baseMetrics

    const impactScore = calculateImpact(confidentiality, integrity, availability, scope)
    const exploitabilityScore = calculateExploitability(attackVector, attackComplexity, privilegesRequired, userInteraction, scope)
    const isScopeChanged = SCOPE_SCORES[scope as keyof typeof SCOPE_SCORES]

    let baseScore = 0

    if (impactScore <= 0) {
        baseScore = 0
    } else if (isScopeChanged) {
        baseScore = Math.min(1.08 * (exploitabilityScore + impactScore), 10.0)
    } else {
        baseScore = Math.min(exploitabilityScore + impactScore, 10.0)
    }

    return roundUp(baseScore)
}

/**
 * Calculate the CVSS temporal score
 * @param {Cvss3TemporalMetrics} temporalMetrics The CVSS 3.x temporal metrics
 * @param {number} baseScore The CVSS base score
 * @returns {number} The CVSS temporal score
 */
export const calculateTemporalScore = (temporalMetrics: Cvss3TemporalMetrics, baseScore: number): number => {
    const { exploitCodeMaturity, remediationLevel, reportConfidence } = temporalMetrics

    const E = EXPLOIT_CODE_MATURITY_SCORES[exploitCodeMaturity as keyof typeof EXPLOIT_CODE_MATURITY_SCORES]
    const RL = REMEDIATION_LEVEL_SCORES[remediationLevel as keyof typeof REMEDIATION_LEVEL_SCORES]
    const RC = REPORT_CONFIDENCE_SCORES[reportConfidence as keyof typeof REPORT_CONFIDENCE_SCORES]

    const temporalScore = baseScore * E * RL * RC

    return roundUp(temporalScore)
}

/**
 * Calculate the CVSS environmental score
 * @param {Cvss3EnvironmentalMetrics} environmentalMetrics The CVSS 3.x environmental metrics
 * @param {Cvss3TemporalMetrics} temporalMetrics The CVSS 3.x temporal metrics
 * @param {Cvss3Version} version The CVSS version
 * @returns {number} The CVSS environmental score
 */
export const calculateEnvironmentalScore = (environmentalMetrics: Cvss3EnvironmentalMetrics, temporalMetrics: Cvss3TemporalMetrics, version: Cvss3Version): number => {
    const { confidentialityRequirement, integrityRequirement, availabilityRequirement } = environmentalMetrics
    const CR = REQUIREMENT_SCORES[confidentialityRequirement as keyof typeof REQUIREMENT_SCORES]
    const IR = REQUIREMENT_SCORES[integrityRequirement as keyof typeof REQUIREMENT_SCORES]
    const AR = REQUIREMENT_SCORES[availabilityRequirement as keyof typeof REQUIREMENT_SCORES]

    const { modifiedConfidentiality, modifiedIntegrity, modifiedAvailability, modifiedScope } = environmentalMetrics
    const C = IMPACT_SCORES[modifiedConfidentiality as keyof typeof IMPACT_SCORES]
    const I = IMPACT_SCORES[modifiedIntegrity as keyof typeof IMPACT_SCORES]
    const A = IMPACT_SCORES[modifiedAvailability as keyof typeof IMPACT_SCORES]
    const isScopeChanged = SCOPE_SCORES[modifiedScope as keyof typeof SCOPE_SCORES]

    const adjustedC = C * CR
    const adjustedI = I * IR
    const adjustedA = A * AR
    const adjustedImpactScore = Math.min(1 - (1 - adjustedC) * (1 - adjustedI) * (1 - adjustedA), 0.915)

    let impactScore = 0

    if (isScopeChanged) {
        if (version === '3.1') {
            impactScore = 7.52 * (adjustedImpactScore - 0.029) - 3.25 * Math.pow(adjustedImpactScore * 0.9731 - 0.02, 13)
        } else { // CVSS 3.0
            impactScore = 7.52 * (adjustedImpactScore - 0.029) - 3.25 * Math.pow(adjustedImpactScore - 0.02, 15)
        }
    } else {
        impactScore = 6.42 * adjustedImpactScore
    }

    const { modifiedAttackVector, modifiedAttackComplexity, modifiedPrivilegesRequired, modifiedUserInteraction } = environmentalMetrics

    const exploitabilityScore = calculateExploitability(modifiedAttackVector, modifiedAttackComplexity, modifiedPrivilegesRequired, modifiedUserInteraction, modifiedScope)

    let environmentalScore = 0

    if (impactScore <= 0) {
        environmentalScore = 0.0
    } else if (isScopeChanged) {
        environmentalScore = Math.min(1.08 * (exploitabilityScore + impactScore), 10.0)
    } else {
        environmentalScore = Math.min(exploitabilityScore + impactScore, 10.0)
    }

    environmentalScore = roundUp(environmentalScore)

    const { exploitCodeMaturity, remediationLevel, reportConfidence } = temporalMetrics
    const E = EXPLOIT_CODE_MATURITY_SCORES[exploitCodeMaturity as keyof typeof EXPLOIT_CODE_MATURITY_SCORES]
    const RL = REMEDIATION_LEVEL_SCORES[remediationLevel as keyof typeof REMEDIATION_LEVEL_SCORES]
    const RC = REPORT_CONFIDENCE_SCORES[reportConfidence as keyof typeof REPORT_CONFIDENCE_SCORES]

    environmentalScore = environmentalScore * E * RL * RC

    return roundUp(environmentalScore)
}

/**
 * Get the CVSS 3.x severity from the score
 * @param {number} score The CVSS 3.x score
 * @returns {Cvss3Severity} The CVSS 3.x severity
 */
export const getSeverity = (score: number): Cvss3Severity => {
    if (score >= 9.0) {
        return 'Critical'
    } else if (score >= 7.0) {
        return 'High'
    } else if (score >= 4.0) {
        return 'Medium'
    } else if (score >= 0.1) {
        return 'Low'
    } else {
        return 'None'
    }
}

/**
 * Check if the CVSS 3.x vector string is valid
 * @param {string} vectorString The CVSS 3.x vector string
 * @returns {boolean} True if the vector string is valid, false otherwise
 */
export const isValidVectorString = (vectorString: string): boolean => {
    try {
        parseVectorString(vectorString)
        return true
    } catch (error) {
        return false
    }
}

/**
 * Calculate the CVSS 3.x score from the vector string
 * @param {string} vectorString The CVSS 3.x vector string
 * @returns {Cvss3Score} The CVSS 3.x score
 */
export const calculateScore = (vectorString: string): Cvss3Score => {
    const parseVectorStringResult = parseVectorString(vectorString)
    const { version, baseMetrics, temporalMetrics, environmentalMetrics } = parseVectorStringResult

    const baseScoreValue = calculateBaseScore(baseMetrics)
    const temporalScoreValue = calculateTemporalScore(temporalMetrics, baseScoreValue)
    const environmentalScoreValue = calculateEnvironmentalScore(environmentalMetrics, temporalMetrics, version)

    const baseScore : Cvss3BaseScore = {
        value: baseScoreValue,
        severity: getSeverity(baseScoreValue),
        baseMetrics,
        vectorString,
    }

    const temporalScore : Cvss3TemporalScore = {
        value: temporalScoreValue,
        severity: getSeverity(temporalScoreValue),
        temporalMetrics,
        vectorString,
    }

    const environmentalScore : Cvss3EnvironmentalScore = {
        value: environmentalScoreValue,
        severity: getSeverity(environmentalScoreValue),
        environmentalMetrics,
        vectorString,
    }

    const overallScore = roundUp((baseScoreValue + temporalScoreValue + environmentalScoreValue) / 3)
    const overallSeverity = getSeverity(overallScore)

    return {
        version,
        baseScore,
        temporalScore,
        environmentalScore,
        overallScore,
        overallSeverity,
        vectorString,
    }
}
