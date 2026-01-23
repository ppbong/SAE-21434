import { AttackFeasibilityRating } from "./attack-feasibility"

/**
 * 攻击潜力核心参数（Attack Potential Core Parameter）
 * 
 * Elapsed Time - 消耗时间
 * Specialist Expertise - 专业技能
 * Knowledge of the item or component - 专项知识
 * Window of Opportunity - 机会窗口
 * Equipment - 装备
 */
export type AttackPotentialCoreParameter = 'Elapsed Time' | 'Specialist Expertise' | 'Knowledge of the item or component' | 'Window of Opportunity' | 'Equipment'

/**
 * Attack Potential Core Parameter Short
 * 
 * ET - Elapsed Time（消耗时间）
 * SE - Specialist Expertise（专业技能）
 * KoIC - Knowledge of the item or component（专项知识）
 * WoO - Window of Opportunity（机会窗口）
 * Eq - Equipment（装备）
 */
export type AttackPotentialCoreParameterShort = 'ET' | 'SE' | 'KoIC' | 'WoO' | 'Eq'

/**
 * Attack Potential Core Parameter Option
 * 
 * @property {AttackPotentialCoreParameter} parameter - attack potential core parameter
 * @property {AttackPotentialCoreParameterShort} short - attack potential core parameter short
 */
export interface AttackPotentialCoreParameterOption {
    parameter: AttackPotentialCoreParameter
    short: AttackPotentialCoreParameterShort
}

/**
 * Attack Potential Core Parameter Option List
 */
const ATTACK_POTENTIAL_CORE_PARAMETER_OPTIONS: AttackPotentialCoreParameterOption[] = [
    { parameter: 'Elapsed Time', short: 'ET' },
    { parameter: 'Specialist Expertise', short: 'SE' },
    { parameter: 'Knowledge of the item or component', short: 'KoIC'},
    { parameter: 'Window of Opportunity', short: 'WoO' },
    { parameter: 'Equipment', short: 'Eq' }
]

/**
 * Get Attack Potential Core Parameter Options
 * 
 * @returns {AttackPotentialCoreParameterOption[]} attack potential core parameter options
 */
export const getAttackPotentialCoreParameterOptions = (): AttackPotentialCoreParameterOption[] => {
    return ATTACK_POTENTIAL_CORE_PARAMETER_OPTIONS
}

/**
 * Elapsed Time Parameter Value
 * 
 * <=1 day - 1天内
 * <=1 week - 1周内
 * <=1 month - 1月内
 * <=6 months - 6月内
 * >6 months - 6月以上
 */
export type ElapsedTimeParameterValue = '<=1 day' | '<=1 week' | '<=1 month' | '<=6 months' | '>6 months'

/**
 * Elapsed Time Parameter Value Short
 * 
 * LE1D - <=1 day（1天内）
 * LE1W - <=1 week（1周内）
 * LE1M - <=1 month（1月内）
 * LE6M - <=6 months（6月内）
 * GT6M - >6 months（6月以上）
 */
export type ElapsedTimeParameterValueShort = 'LE1D' | 'LE1W' | 'LE1M' | 'LE6M' | 'GT6M'

/**
 * Specialist Expertise Parameter Value
 * 
 * Layman - 新手
 * Proficient - 专业人员
 * Expert - 专家
 * Multiple experts - 多个专家
 */
export type SpecialistExpertiseParameterValue = 'Layman' | 'Proficient' | 'Expert' | 'Multiple experts'

/**
 * Specialist Expertise Parameter Value Short
 * 
 * LY - Layman（新手）
 * PF - Proficient（专业人员）
 * EX - Expert（专家）
 * MX - Multiple experts（多个专家）
 */
export type SpecialistExpertiseParameterValueShort = 'LY' | 'PF' | 'EX' | 'MX'

/**
 * Knowledge of the Item or Component Parameter Value
 * 
 * Public information - 公开信息
 * Restricted information - 受限信息
 * Confidential information - 机密信息
 * Strictly confidential information - 严格机密信息 
 */
export type KnowledgeOfTheItemOrComponentParameterValue = 'Public information' | 'Restricted information' | 'Confidential information' | 'Strictly confidential information'

/**
 * Knowledge of the Item or Component Parameter Value Short
 * 
 * PI - Public information（公开信息）
 * RI - Restricted information（受限信息）
 * CI - Confidential information（机密信息）
 * SCI - Strictly confidential information（严格机密信息）
 */
export type KnowledgeOfTheItemOrComponentParameterValueShort = 'PI' | 'RI' | 'CI' | 'SCI'

/**
 * Window of Opportunity Parameter Value
 * 
 * Unlimited - 无限制
 * Easy - 容易
 * Moderate - 中等
 * Difficult - 困难
 */
export type WindowOfOpportunityParameterValue = 'Unlimited' | 'Easy' | 'Moderate' | 'Difficult'

/**
 * Window of Opportunity Parameter Value Short
 * 
 * UN - Unlimited（无限制）
 * EA - Easy（容易）
 * MO - Moderate（中等）
 * DI - Difficult（困难）
 */
export type WindowOfOpportunityParameterValueShort = 'UN' | 'EA' | 'MO' | 'DI'

/**
 * Equipment Parameter Value
 * 
 * Standard - 标准装备
 * Specialized - 专业装备
 * Bespoke - 定制装备
 * Multiple bespoke - 多个定制装备
 */
export type EquipmentParameterValue = 'Standard' | 'Specialized' | 'Bespoke' | 'Multiple bespoke'

/**
 * Equipment Parameter Value Short
 * 
 * ST - Standard（标准装备）
 * SP - Specialized（专业装备）
 * BS - Bespoke（定制装备）
 * MB - Multiple bespoke（多个定制装备）
 */
export type EquipmentParameterValueShort = 'ST' | 'SP' | 'BS' | 'MB'

/**
 * Elapsed Time Parameter Value Option
 * 
 * @property {ElapsedTimeParameterValue} parameter - elapsed time parameter value
 * @property {ElapsedTimeParameterValueShort} short - elapsed time parameter value short
 * @property {number} value - elapsed time parameter value
 */
export interface ElapsedTimeParameterValueOption {
    parameter: ElapsedTimeParameterValue
    short: ElapsedTimeParameterValueShort
    value: number
}

/**
 * Specialist Expertise Parameter Value Option
 * 
 * @property {SpecialistExpertiseParameterValue} parameter - specialist expertise parameter value
 * @property {SpecialistExpertiseParameterValueShort} short - specialist expertise parameter value short
 * @property {number} value - specialist expertise parameter value
 */
export interface SpecialistExpertiseParameterValueOption {
    parameter: SpecialistExpertiseParameterValue
    short: SpecialistExpertiseParameterValueShort
    value: number
}

/**
 * Knowledge of the Item or Component Parameter Value Option
 * 
 * @property {KnowledgeOfTheItemOrComponentParameterValue} parameter - knowledge of the item or component parameter value
 * @property {KnowledgeOfTheItemOrComponentParameterValueShort} short - knowledge of the item or component parameter value short
 * @property {number} value - knowledge of the item or component parameter value
 */
export interface KnowledgeOfTheItemOrComponentParameterValueOption {
    parameter: KnowledgeOfTheItemOrComponentParameterValue
    short: KnowledgeOfTheItemOrComponentParameterValueShort
    value: number
}

/**
 * Window of Opportunity Parameter Value Option
 * 
 * @property {WindowOfOpportunityParameterValue} parameter - window of opportunity parameter value
 * @property {WindowOfOpportunityParameterValueShort} short - window of opportunity parameter value short
 * @property {number} value - window of opportunity parameter value
 */
export interface WindowOfOpportunityParameterValueOption {
    parameter: WindowOfOpportunityParameterValue
    short: WindowOfOpportunityParameterValueShort
    value: number
}

/**
 * Equipment Parameter Value Option
 * 
 * @property {EquipmentParameterValue} parameter - equipment parameter value
 * @property {EquipmentParameterValueShort} short - equipment parameter value short
 * @property {number} value - equipment parameter value
 */
export interface EquipmentParameterValueOption {
    parameter: EquipmentParameterValue
    short: EquipmentParameterValueShort
    value: number
}

/**
 * Attack Potential Parameter Value Option
 * 
 * @property {ElapsedTimeParameterValueOption[]} elapsedTimeOptions - elapsed time parameter value options
 * @property {SpecialistExpertiseParameterValueOption[]} specialistExpertiseOptions - specialist expertise parameter value options
 * @property {KnowledgeOfTheItemOrComponentParameterValueOption[]} knowledgeOfTheItemOrComponentOptions - knowledge of the item or component parameter value options
 * @property {WindowOfOpportunityParameterValueOption[]} windowOfOpportunityOptions - window of opportunity parameter value options
 * @property {EquipmentParameterValueOption[]} equipmentOptions - equipment parameter value options
 */
export interface AttackPotentialParameterValueOption {
    elapsedTimeOptions: ElapsedTimeParameterValueOption[]
    specialistExpertiseOptions: SpecialistExpertiseParameterValueOption[]
    knowledgeOfTheItemOrComponentOptions: KnowledgeOfTheItemOrComponentParameterValueOption[]
    windowOfOpportunityOptions: WindowOfOpportunityParameterValueOption[]
    equipmentOptions: EquipmentParameterValueOption[]
}

/**
 * Attack Potential Parameter Value Options
 */
const ATTACK_POTENTIAL_PARAMETER_VALUE_OPTIONS: AttackPotentialParameterValueOption[] = [
    {
        elapsedTimeOptions: [
            { parameter: '<=1 day', short: 'LE1D', value: 0 },
            { parameter: '<=1 week', short: 'LE1W', value: 1 },
            { parameter: '<=1 month', short: 'LE1M', value: 4 },
            { parameter: '<=6 months', short: 'LE6M', value: 17 },
            { parameter: '>6 months', short: 'GT6M', value: 19 },
        ],
        specialistExpertiseOptions: [
            { parameter: 'Layman', short: 'LY', value: 0 },
            { parameter: 'Proficient', short: 'PF', value: 3 },
            { parameter: 'Expert', short: 'EX', value: 6 },
            { parameter: 'Multiple experts', short: 'MX', value: 8 },
        ],
        knowledgeOfTheItemOrComponentOptions: [
            { parameter: 'Public information', short: 'PI', value: 0 },
            { parameter: 'Restricted information', short: 'RI', value: 3 },
            { parameter: 'Confidential information', short: 'CI', value: 7 },
            { parameter: 'Strictly confidential information', short: 'SCI', value: 11 },
        ],
        windowOfOpportunityOptions: [
            { parameter: 'Unlimited', short: 'UN', value: 0 },
            { parameter: 'Easy', short: 'EA', value: 1 },
            { parameter: 'Moderate', short: 'MO', value: 4 },
            { parameter: 'Difficult', short: 'DI', value: 10 },
        ],
        equipmentOptions: [
            { parameter: 'Standard', short: 'ST', value: 0 },
            { parameter: 'Specialized', short: 'SP', value: 4 },
            { parameter: 'Bespoke', short: 'BS', value: 7 },
            { parameter: 'Multiple bespoke', short: 'MB', value: 9 },
        ],
    },
]

/**
 * Get Attack Potential Parameter Value Options
 * 
 * @returns {AttackPotentialParameterValueOption[]} attack potential parameter value options
 */
export const getAttackPotentialParameterValueOptions = (): AttackPotentialParameterValueOption[] => {
    return ATTACK_POTENTIAL_PARAMETER_VALUE_OPTIONS
}

/**
 * Attack Potential Parameter Selected Value
 * 
 * @property {ElapsedTimeParameterValueOption} elapsedTime - elapsed time parameter value option
 * @property {SpecialistExpertiseParameterValueOption} specialistExpertise - specialist expertise parameter value option
 * @property {KnowledgeOfTheItemOrComponentParameterValueOption} knowledgeOfTheItemOrComponent - knowledge of the item or component parameter value option
 * @property {WindowOfOpportunityParameterValueOption} windowOfOpportunity - window of opportunity parameter value option
 * @property {EquipmentParameterValueOption} equipment - equipment parameter value option
 */
export interface AttackPotentialParameterSelectedValue {
    elapsedTime: ElapsedTimeParameterValueOption
    specialistExpertise: SpecialistExpertiseParameterValueOption
    knowledgeOfTheItemOrComponent: KnowledgeOfTheItemOrComponentParameterValueOption
    windowOfOpportunity: WindowOfOpportunityParameterValueOption
    equipment: EquipmentParameterValueOption
}

/**
 * Attack Potential Score Value
 * 
 * @property {number} elapsedTime - elapsed time score value
 * @property {number} specialistExpertise - specialist expertise score value
 * @property {number} knowledgeOfTheItemOrComponent - knowledge of the item or component score value
 * @property {number} windowOfOpportunity - window of opportunity score value
 * @property {number} equipment - equipment score value
 */
export interface AttackPotentialScoreValue {
    elapsedTime: number
    specialistExpertise: number
    knowledgeOfTheItemOrComponent: number
    windowOfOpportunity: number
    equipment: number
}

/**
 * Get Attack Potential Score Value
 * 
 * @param {AttackPotentialParameterSelectedValue} selectedParameter attack potential parameter selected value
 * @returns {AttackPotentialScoreValue} attack potential score value
 */
export const getAttackPotentialScore = (selectedParameter: AttackPotentialParameterSelectedValue): AttackPotentialScoreValue => {
    return {
        elapsedTime: selectedParameter.elapsedTime.value,
        specialistExpertise: selectedParameter.specialistExpertise.value,
        knowledgeOfTheItemOrComponent: selectedParameter.knowledgeOfTheItemOrComponent.value,
        windowOfOpportunity: selectedParameter.windowOfOpportunity.value,
        equipment: selectedParameter.equipment.value,
    }
}

/**
 * Calculate Attack Potential Score
 * 
 * @param {AttackPotentialScoreValue} scoreValue attack potential score value
 * @returns {number} attack potential score total
 */
export const calculateAttackPotentialScore = (scoreValue: AttackPotentialScoreValue): number => {
    return scoreValue.elapsedTime + scoreValue.specialistExpertise + scoreValue.knowledgeOfTheItemOrComponent + scoreValue.windowOfOpportunity + scoreValue.equipment
}

/**
 * Determine Attack Feasibility Rating With Attack Potential Score
 * 
 * @param {number} attackPotentialScore attack potential score
 * @returns {AttackFeasibilityRating} attack feasibility rating
 */
export const determineAttackFeasibilityRatingWithAttackPotentialScore = (attackPotentialScore: number): AttackFeasibilityRating => {
    if (attackPotentialScore >=0 && attackPotentialScore <= 9) {
        return 'High'
    }

    if (attackPotentialScore >= 10 && attackPotentialScore <= 13) {
        return 'High'
    }

    if (attackPotentialScore >= 14 && attackPotentialScore <= 19) {
        return 'Medium'
    }

    if (attackPotentialScore >= 20 && attackPotentialScore <= 24) {
        return 'Low'
    }

    if (attackPotentialScore >= 25) {
        return 'Very low'
    }

    throw new Error(`Attack potential score ${attackPotentialScore} invalid`)
}
