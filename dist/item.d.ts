import { Component } from './component';
import { Asset } from './asset';
/**
 * 运行环境（Operational Environment）
 *
 * @property {string} name - 运行环境名称
 * @property {string} description - 运行环境描述
 */
export interface OperationalEnvironment {
    name: string;
    description: string;
    components?: Component[];
}
/**
 * 相关项（Item）
 *
 * @property {string} name - 相关项名称
 * @property {string} code - 相关项代码（例：ITEM-001）
 * @property {string} description - 相关项描述
 * @property {string} category - 相关项分类
 * @property {Component[]} components - 相关项包含的组件
 * @property {OperationalEnvironment[]} operationalEnvironments - 相关项包含的运行环境（边界内外的交互）
 * @property {Asset[]} assets - 相关项包含的资产
 */
export interface Item {
    name: string;
    code: string;
    description: string;
    category?: string;
    components?: Component[];
    operationalEnvironments?: OperationalEnvironment[];
    assets?: Asset[];
}
