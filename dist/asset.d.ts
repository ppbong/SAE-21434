import { Item } from "./item";
import { CybersecurityProperty } from "./property";
/**
 * 资产（Asset）
 *
 * @property {string} name - 资产名称
 * @property {string} code - 资产代码（例：ASSET-001）
 * @property {string} category - 资产分类
 * @property {string[]} tags - 资产标签
 * @property {Item} fromItem - 资产相关项（来源）
 * @property {CybersecurityProperty[]} cybersecurityProperties - 资产的网络安全属性
 */
export interface Asset {
    name: string;
    code?: string;
    category?: string;
    tags?: string[];
    fromItem?: Item;
    cybersecurityProperties: CybersecurityProperty[];
}
/**
 * 共享资产（Shared Asset）
 *
 * @property {string} name - 共享资产名称
 * @property {string} globalCode - 全局资产代码（例：G-ASSET-001）
 * @property {string} category - 资产分类
 * @property {string[]} tags - 资产标签
 * @property {Item} refItem - 资产相关项（引用）
 * @property {CybersecurityProperty[]} cybersecurityProperties - 资产的网络安全属性
 */
export interface SharedAsset extends Omit<Asset, 'code' | 'fromItem'> {
    globalCode?: string;
    refItem?: Item;
}
