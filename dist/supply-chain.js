/**
 * 供应商类别选项列表（Supplier Category Option List）
 */
const SUPPLIER_CATEGORY_OPTIONS = [
    { category: 'Hardware Supplier', short: 'HS' },
    { category: 'Software Supplier', short: 'SS' },
    { category: 'Service Provider', short: 'SP' },
    { category: 'Component Supplier', short: 'CS' },
    { category: 'Raw-Material Supplier', short: 'RMS' },
];
/**
 * 获取供应商类别选项列表（Get Supplier Category Option List）
 *
 * @returns 供应商类别选项列表
 */
export const getSupplierCategoryOptions = () => {
    return SUPPLIER_CATEGORY_OPTIONS;
};
