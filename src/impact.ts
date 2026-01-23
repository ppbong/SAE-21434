/**
 * 影响分类（Impact Category）
 * 
 * Safety - 安全
 * Financial - 财务
 * Operational - 运营
 * Privacy - 隐私
 */
export type ImpactCategory = 'Safety' | 'Financial' | 'Operational' | 'Privacy'

/**
 * Impact Category Short
 * 
 * S - Safety（安全）
 * F - Financial（财务）
 * O - Operational（运营）
 * P - Privacy（隐私）
 */
export type ImpactCategoryShort = 'S' | 'F' | 'O' | 'P'

/**
 * Impact Category Option
 * 
 * @property {ImpactCategory} category - impact category
 * @property {ImpactCategoryShort} short - impact category short
 * @property {boolean} isExtended - whether the category is extended
 */
export interface ImpactCategoryOption {
    category: ImpactCategory
    short: ImpactCategoryShort
    isExtended?: boolean
}

/**
 * Impact Category Options
 */
const IMPACT_CATEGORY_OPTIONS: ImpactCategoryOption[] = [
    { category: 'Safety', short: 'S' },
    { category: 'Financial', short: 'F' },
    { category: 'Operational', short: 'O' },
    { category: 'Privacy', short: 'P' },
]

/**
 * Get Impact Category Options
 * 
 * @returns {ImpactCategoryOption[]} impact category options
 */
export const getImpactCategoryOptions = (): ImpactCategoryOption[] => {
    return IMPACT_CATEGORY_OPTIONS
}

/**
 * 影响等级（Impact Rating）
 * 
 * Severe - 严重
 * Major - 主要
 * Moderate - 中等
 * Negligible - 微不足道
 */
export type ImpactRating = 'Severe' | 'Major' | 'Moderate' | 'Negligible'

/**
 * Impact Rating Short
 * 
 * Se - Severe（严重）
 * Ma - Major（主要）
 * Mo - Moderate（中等）
 * Ne - Negligible（微不足道）  
 */
export type ImpactRatingShort = 'Se' | 'Ma' | 'Mo' | 'Ne'

/**
 * Impact Rating Option
 * 
 * @property {ImpactRating} rating - impact rating
 * @property {ImpactRatingShort} short - impact rating short
 */
export interface ImpactRatingOption {
    rating: ImpactRating
    short: ImpactRatingShort
}

/**
 * Impact Rating Options
 */
const IMPACT_RATING_OPTIONS: ImpactRatingOption[] = [
    { rating: 'Severe', short: 'Se' },
    { rating: 'Major', short: 'Ma' },
    { rating: 'Moderate', short: 'Mo' },
    { rating: 'Negligible', short: 'Ne' },
]

/**
 * Get Impact Rating Options
 * 
 * @returns {ImpactRatingOption[]} impact rating options
 */
export const getImpactRatingOptions = (): ImpactRatingOption[] => {
    return IMPACT_RATING_OPTIONS
}

/**
 * 影响不良后果（Adverse Consequence）
 * 
 * Involving Vehicle - 涉及车辆
 * Involving Vehicle Function - 涉及车辆功能
 * Affecting Road User - 影响路人
 */
export type AdverseConsequence = 'Involving Vehicle' | 'Involving Vehicle Function' | 'Affecting Road User'

/**
 * Adverse Consequence Short
 * 
 * IV - Involving Vehicle（涉及车辆）
 * IVF - Involving Vehicle Function（涉及车辆功能）
 * ARU - Affecting Road User（影响路人）
 */
export type AdverseConsequenceShort = 'IV' | 'IVF' | 'ARU'

/**
 * Adverse Consequence Option
 * 
 * @property {AdverseConsequence} consequence - adverse consequence
 * @property {AdverseConsequenceShort} short - adverse consequence short
 */
export interface AdverseConsequenceOption {
    consequence: AdverseConsequence
    short: AdverseConsequenceShort
}

/**
 * Adverse Consequence Options
 */
const IMPACT_ADVERSE_CONSEQUENCE_OPTIONS: AdverseConsequenceOption[] = [
    { consequence: 'Involving Vehicle', short: 'IV' },
    { consequence: 'Involving Vehicle Function', short: 'IVF' },
    { consequence: 'Affecting Road User', short: 'ARU' },
]

/**
 * Get Adverse Consequence Options
 * 
 * @returns {AdverseConsequenceOption[]} adverse consequence options
 */
export const getAdverseConsequenceOptions = (): AdverseConsequenceOption[] => {
    return IMPACT_ADVERSE_CONSEQUENCE_OPTIONS
}
