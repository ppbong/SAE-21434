/**
 * 获取风险值（Risk Value）
 *
 * @param impactCategoryShort 影响分类
 * @param riskValue 风险值
 * @returns 风险值字符串（例如：'S:5'）或风险值数字（例如：5）
 */
export const getRiskValue = (impactCategoryShort, riskValue) => {
    if (impactCategoryShort) {
        return impactCategoryShort + ':' + riskValue;
    }
    return riskValue;
};
