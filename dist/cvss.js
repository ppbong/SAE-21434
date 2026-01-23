/**
 * CVSS 3.x Attack Vector Scores
 */
const ATTACK_VECTOR_SCORES = {
    N: 0.85,
    A: 0.62,
    L: 0.55,
    P: 0.27
};
/**
 * CVSS 3.x Attack Complexity Scores
 */
const ATTACK_COMPLEXITY_SCORES = {
    L: 0.77,
    H: 0.44
};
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
};
/**
 * CVSS 3.x User Interaction Scores
 */
const USER_INTERACTION_SCORES = {
    N: 0.85,
    R: 0.62
};
/**
 * CVSS 3.x Scope Scores
 */
const SCOPE_SCORES = {
    U: false,
    C: true
};
/**
 * CVSS 3.x Impact Scores
 */
const IMPACT_SCORES = {
    N: 0.0,
    L: 0.22,
    M: 0.56,
    H: 0.91
};
/**
 * CVSS 3.x Exploit Code Maturity Scores
 */
const EXPLOIT_CODE_MATURITY_SCORES = {
    X: 1.0,
    U: 0.91,
    P: 0.94,
    F: 0.97,
    H: 1.0
};
/**
 * CVSS 3.x Remediation Level Scores
 */
const REMEDIATION_LEVEL_SCORES = {
    X: 1.0,
    O: 0.95,
    T: 0.96,
    W: 0.97,
    U: 1.0
};
/**
 * CVSS 3.x Report Confidence Scores
 */
const REPORT_CONFIDENCE_SCORES = {
    X: 1.0,
    U: 0.92,
    R: 0.96,
    C: 1.0
};
/**
 * CVSS 3.x Requirement Scores
 */
const REQUIREMENT_SCORES = {
    X: 1.0,
    L: 0.5,
    M: 1.0,
    H: 1.5
};
/**
 * Check if the metric pairs are missing any of the required metrics
 * @param {string[]} metricPairs The metric pairs to check
 * @param {string[]} requiredMetrics The required metrics
 * @returns {boolean} True if the metric pairs are missing any of the required metrics, false otherwise
 */
const isMissingRequiredMetrics = (metricPairs, requiredMetrics) => {
    const metricNames = metricPairs.map(metricPair => metricPair.split(':')[0]);
    return requiredMetrics.some(requiredMetric => !metricNames.includes(requiredMetric));
};
/**
 * Extract the value of a metric from the metric pairs
 * @param {string[]} metricPairs The metric pairs to extract the value from
 * @param {string} metricName The name of the metric to extract the value for
 * @param {string} defaultValue The default value to return if the metric is not found
 * @returns {string} The value of the metric, or the default value if the metric is not found
 */
const extractMetricsValue = (metricPairs, metricName, defaultValue) => {
    const matchKey = metricName + ':';
    return metricPairs.find(metricPair => metricPair.startsWith(matchKey))?.split(':')[1] || defaultValue || '';
};
/**
 * Parse the CVSS vector string and return the parsed metrics
 * @param {string} vectorString The CVSS vector string to parse
 * @returns {ParseVectorStringResult} The parsed metrics
 * @throws {Error} If the vector string is invalid or missing required metrics
 */
export const parseVectorString = (vectorString) => {
    const vectorRegex = /^CVSS:([0-9]\.[0-9])\/(.*)$/;
    const match = vectorString.match(vectorRegex);
    if (!match) {
        throw new Error('Invalid CVSS vector string format');
    }
    const version = match[1];
    const metricsString = match[2];
    const metricsPairs = metricsString?.split('/') || [];
    const requiredMetrics = ['AV', 'AC', 'PR', 'UI', 'S', 'C', 'I', 'A'];
    if (isMissingRequiredMetrics(metricsPairs, requiredMetrics)) {
        throw new Error('Missing required CVSS base metrics');
    }
    const baseMetrics = {
        attackVector: extractMetricsValue(metricsPairs, 'AV'),
        attackComplexity: extractMetricsValue(metricsPairs, 'AC'),
        privilegesRequired: extractMetricsValue(metricsPairs, 'PR'),
        userInteraction: extractMetricsValue(metricsPairs, 'UI'),
        scope: extractMetricsValue(metricsPairs, 'S'),
        confidentiality: extractMetricsValue(metricsPairs, 'C'),
        integrity: extractMetricsValue(metricsPairs, 'I'),
        availability: extractMetricsValue(metricsPairs, 'A')
    };
    const temporalMetrics = {
        exploitCodeMaturity: extractMetricsValue(metricsPairs, 'E', 'X'),
        remediationLevel: extractMetricsValue(metricsPairs, 'RL', 'X'),
        reportConfidence: extractMetricsValue(metricsPairs, 'RC', 'X')
    };
    const environmentalMetrics = {
        confidentialityRequirement: extractMetricsValue(metricsPairs, 'CR', 'X'),
        integrityRequirement: extractMetricsValue(metricsPairs, 'IR', 'X'),
        availabilityRequirement: extractMetricsValue(metricsPairs, 'AR', 'X'),
        modifiedAttackVector: extractMetricsValue(metricsPairs, 'MAV', baseMetrics.attackVector),
        modifiedAttackComplexity: extractMetricsValue(metricsPairs, 'MAC', baseMetrics.attackComplexity),
        modifiedPrivilegesRequired: extractMetricsValue(metricsPairs, 'MPR', baseMetrics.privilegesRequired),
        modifiedUserInteraction: extractMetricsValue(metricsPairs, 'MUI', baseMetrics.userInteraction),
        modifiedScope: extractMetricsValue(metricsPairs, 'MS', baseMetrics.scope),
        modifiedConfidentiality: extractMetricsValue(metricsPairs, 'MC', baseMetrics.confidentiality),
        modifiedIntegrity: extractMetricsValue(metricsPairs, 'MI', baseMetrics.integrity),
        modifiedAvailability: extractMetricsValue(metricsPairs, 'MA', baseMetrics.availability)
    };
    return {
        version,
        baseMetrics,
        temporalMetrics,
        environmentalMetrics
    };
};
/**
 * Calculate the CVSS impact score
 * @param {string} confidentiality The confidentiality metric value
 * @param {string} integrity The integrity metric value
 * @param {string} availability The availability metric value
 * @param {string} scope The scope metric value
 * @returns {number} The CVSS impact score
 */
export const calculateImpact = (confidentiality, integrity, availability, scope) => {
    const C = IMPACT_SCORES[confidentiality];
    const I = IMPACT_SCORES[integrity];
    const A = IMPACT_SCORES[availability];
    const isScopeChanged = SCOPE_SCORES[scope];
    const impactSubScore = 1 - (1 - C) * (1 - I) * (1 - A);
    if (isScopeChanged) {
        return 7.52 * (impactSubScore - 0.029) - 3.25 * Math.pow(impactSubScore - 0.02, 15);
    }
    else {
        return 6.42 * impactSubScore;
    }
};
/**
 * Calculate the CVSS exploitability score
 * @param {string} attackVector The attack vector metric value
 * @param {string} attackComplexity The attack complexity metric value
 * @param {string} privilegesRequired The privileges required metric value
 * @param {string} userInteraction The user interaction metric value
 * @param {string} scope The scope metric value
 * @returns {number} The CVSS exploitability score
 */
export const calculateExploitability = (attackVector, attackComplexity, privilegesRequired, userInteraction, scope) => {
    const AV = ATTACK_VECTOR_SCORES[attackVector];
    const AC = ATTACK_COMPLEXITY_SCORES[attackComplexity];
    const _PR = PRIVILEGES_REQUIRED_SCORES[privilegesRequired];
    const UI = USER_INTERACTION_SCORES[userInteraction];
    const isScopeChanged = SCOPE_SCORES[scope];
    const PR = isScopeChanged ? _PR.C : _PR.U;
    return 8.22 * AV * AC * PR * UI;
};
/**
 * Round up the value to the nearest 0.1
 * @param {number} value The value to round up
 * @returns {number} The rounded up value
 */
export const roundUp = (value) => {
    return Math.ceil(value * 10) / 10;
};
/**
 * Calculate the CVSS base score
 * @param {Cvss3BaseMetrics} baseMetrics The CVSS 3.x base metrics
 * @returns {number} The CVSS base score
 */
export const calculateBaseScore = (baseMetrics) => {
    const { attackVector, attackComplexity, privilegesRequired, userInteraction, scope, confidentiality, integrity, availability } = baseMetrics;
    const impactScore = calculateImpact(confidentiality, integrity, availability, scope);
    const exploitabilityScore = calculateExploitability(attackVector, attackComplexity, privilegesRequired, userInteraction, scope);
    const isScopeChanged = SCOPE_SCORES[scope];
    let baseScore = 0;
    if (impactScore <= 0) {
        baseScore = 0;
    }
    else if (isScopeChanged) {
        baseScore = Math.min(1.08 * (exploitabilityScore + impactScore), 10.0);
    }
    else {
        baseScore = Math.min(exploitabilityScore + impactScore, 10.0);
    }
    return roundUp(baseScore);
};
/**
 * Calculate the CVSS temporal score
 * @param {Cvss3TemporalMetrics} temporalMetrics The CVSS 3.x temporal metrics
 * @param {number} baseScore The CVSS base score
 * @returns {number} The CVSS temporal score
 */
export const calculateTemporalScore = (temporalMetrics, baseScore) => {
    const { exploitCodeMaturity, remediationLevel, reportConfidence } = temporalMetrics;
    const E = EXPLOIT_CODE_MATURITY_SCORES[exploitCodeMaturity];
    const RL = REMEDIATION_LEVEL_SCORES[remediationLevel];
    const RC = REPORT_CONFIDENCE_SCORES[reportConfidence];
    const temporalScore = baseScore * E * RL * RC;
    return roundUp(temporalScore);
};
/**
 * Calculate the CVSS environmental score
 * @param {Cvss3EnvironmentalMetrics} environmentalMetrics The CVSS 3.x environmental metrics
 * @param {Cvss3TemporalMetrics} temporalMetrics The CVSS 3.x temporal metrics
 * @param {Cvss3Version} version The CVSS version
 * @returns {number} The CVSS environmental score
 */
export const calculateEnvironmentalScore = (environmentalMetrics, temporalMetrics, version) => {
    const { confidentialityRequirement, integrityRequirement, availabilityRequirement } = environmentalMetrics;
    const CR = REQUIREMENT_SCORES[confidentialityRequirement];
    const IR = REQUIREMENT_SCORES[integrityRequirement];
    const AR = REQUIREMENT_SCORES[availabilityRequirement];
    const { modifiedConfidentiality, modifiedIntegrity, modifiedAvailability, modifiedScope } = environmentalMetrics;
    const C = IMPACT_SCORES[modifiedConfidentiality];
    const I = IMPACT_SCORES[modifiedIntegrity];
    const A = IMPACT_SCORES[modifiedAvailability];
    const isScopeChanged = SCOPE_SCORES[modifiedScope];
    const adjustedC = C * CR;
    const adjustedI = I * IR;
    const adjustedA = A * AR;
    const adjustedImpactScore = Math.min(1 - (1 - adjustedC) * (1 - adjustedI) * (1 - adjustedA), 0.915);
    let impactScore = 0;
    if (isScopeChanged) {
        if (version === '3.1') {
            impactScore = 7.52 * (adjustedImpactScore - 0.029) - 3.25 * Math.pow(adjustedImpactScore * 0.9731 - 0.02, 13);
        }
        else { // CVSS 3.0
            impactScore = 7.52 * (adjustedImpactScore - 0.029) - 3.25 * Math.pow(adjustedImpactScore - 0.02, 15);
        }
    }
    else {
        impactScore = 6.42 * adjustedImpactScore;
    }
    const { modifiedAttackVector, modifiedAttackComplexity, modifiedPrivilegesRequired, modifiedUserInteraction } = environmentalMetrics;
    const exploitabilityScore = calculateExploitability(modifiedAttackVector, modifiedAttackComplexity, modifiedPrivilegesRequired, modifiedUserInteraction, modifiedScope);
    let environmentalScore = 0;
    if (impactScore <= 0) {
        environmentalScore = 0.0;
    }
    else if (isScopeChanged) {
        environmentalScore = Math.min(1.08 * (exploitabilityScore + impactScore), 10.0);
    }
    else {
        environmentalScore = Math.min(exploitabilityScore + impactScore, 10.0);
    }
    environmentalScore = roundUp(environmentalScore);
    const { exploitCodeMaturity, remediationLevel, reportConfidence } = temporalMetrics;
    const E = EXPLOIT_CODE_MATURITY_SCORES[exploitCodeMaturity];
    const RL = REMEDIATION_LEVEL_SCORES[remediationLevel];
    const RC = REPORT_CONFIDENCE_SCORES[reportConfidence];
    environmentalScore = environmentalScore * E * RL * RC;
    return roundUp(environmentalScore);
};
/**
 * Get the CVSS 3.x severity from the score
 * @param {number} score The CVSS 3.x score
 * @returns {Cvss3Severity} The CVSS 3.x severity
 */
export const getSeverity = (score) => {
    if (score >= 9.0) {
        return 'Critical';
    }
    else if (score >= 7.0) {
        return 'High';
    }
    else if (score >= 4.0) {
        return 'Medium';
    }
    else if (score >= 0.1) {
        return 'Low';
    }
    else {
        return 'None';
    }
};
/**
 * Check if the CVSS 3.x vector string is valid
 * @param {string} vectorString The CVSS 3.x vector string
 * @returns {boolean} True if the vector string is valid, false otherwise
 */
export const isValidVectorString = (vectorString) => {
    try {
        parseVectorString(vectorString);
        return true;
    }
    catch (error) {
        return false;
    }
};
/**
 * Calculate the CVSS 3.x score from the vector string
 * @param {string} vectorString The CVSS 3.x vector string
 * @returns {Cvss3Score} The CVSS 3.x score
 */
export const calculateScore = (vectorString) => {
    const parseVectorStringResult = parseVectorString(vectorString);
    const { version, baseMetrics, temporalMetrics, environmentalMetrics } = parseVectorStringResult;
    const baseScoreValue = calculateBaseScore(baseMetrics);
    const temporalScoreValue = calculateTemporalScore(temporalMetrics, baseScoreValue);
    const environmentalScoreValue = calculateEnvironmentalScore(environmentalMetrics, temporalMetrics, version);
    const baseScore = {
        value: baseScoreValue,
        severity: getSeverity(baseScoreValue),
        baseMetrics,
        vectorString,
    };
    const temporalScore = {
        value: temporalScoreValue,
        severity: getSeverity(temporalScoreValue),
        temporalMetrics,
        vectorString,
    };
    const environmentalScore = {
        value: environmentalScoreValue,
        severity: getSeverity(environmentalScoreValue),
        environmentalMetrics,
        vectorString,
    };
    const overallScore = roundUp((baseScoreValue + temporalScoreValue + environmentalScoreValue) / 3);
    const overallSeverity = getSeverity(overallScore);
    return {
        version,
        baseScore,
        temporalScore,
        environmentalScore,
        overallScore,
        overallSeverity,
        vectorString,
    };
};
