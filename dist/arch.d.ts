import { Component } from './component';
import { Item } from './item';
/**
 * 网络安全边界（Cybersecurity Boundary）
 *
 * @property {string} name - 边界名称
 * @property {string} description - 边界描述
 */
export interface CybersecurityBoundary {
    name: string;
    description: string;
}
/**
 * 架构设计（Architectural Design）
 *
 * @property {string} name - 设计名称
 * @property {string} description - 设计描述
 * @property {string} category - 设计分类
 * @property {Component[]} components - 设计包含的组件
 * @property {Item[]} items - 设计包含的相关项
 * @property {CybersecurityBoundary[]} boundaries - 设计包含的网络安全边界
 */
export interface ArchitecturalDesign {
    name: string;
    description: string;
    category?: string;
    components?: Component[];
    items?: Item[];
    boundaries?: CybersecurityBoundary[];
}
/**
 * 网络安全声明（Cybersecurity Claim）
 *
 * @description 当风险处置决策为retaining/sharing时，应包含声明。
 * @property {string} name - 声明名称
 * @property {string} description - 声明描述
 */
export interface CybersecurityClaim {
    name: string;
    description: string;
}
/**
 * 网络安全案例（Cybersecurity Case）
 *
 * @description 作为风险评估的参考依据。
 * @property {string} name - 案例名称
 * @property {string} description - 案例描述
 */
export interface CybersecurityCase {
    name: string;
    description: string;
}
/**
 * 网络安全需求（Cybersecurity Requirement）
 *
 * @property {string} name - 需求名称
 * @property {string} description - 需求描述
 */
export interface CybersecurityRequirement {
    name: string;
    description: string;
}
/**
 * 网络安全概念（Cybersecurity Concept）
 *
 * @property {string} name - 概念名称
 * @property {string} description - 概念描述
 */
export interface CybersecurityConcept {
    name: string;
    description: string;
}
/**
 * 网络安全目标（Cybersecurity Goal）
 *
 * @property {string} name - 目标名称
 * @property {string} description - 目标描述
 * @property {CybersecurityRequirement} requirement - 目标关联的安全需求
 */
export interface CybersecurityGoal {
    name: string;
    description: string;
    requirement?: CybersecurityRequirement;
}
/**
 * 网络安全事件（Cybersecurity Event）
 *
 * @property {string} name - 事件名称
 * @property {string} description - 事件描述
 * @property {string} category - 事件分类
 * @property {string} target - 事件目标
 */
export interface CybersecurityEvent {
    name: string;
    description: string;
    category?: string;
    target?: string;
}
/**
 * 网络安全事件（Cybersecurity Incident）
 *
 * @property {string} name - 事件名称
 * @property {string} description - 事件描述
 * @property {string} category - 事件分类
 * @property {string} target - 事件目标
 * @property {string} level - 事件等级
 * @property {string} response - 事件响应
 */
export interface CybersecurityIncident {
    name: string;
    description: string;
    category?: string;
    target?: string;
    level?: string;
    response?: string;
}
/**
 * 网络安全规范（Cybersecurity Specification）
 *
 * @property {string} name - 规范名称
 * @property {string} description - 规范描述
 * @property {ArchitecturalDesign} architectureDesign - 规范关联的架构设计
 * @property {CybersecurityRequirement[]} cybersecurityRequirements - 规范关联的网络安全需求
 */
export interface CybersecuritySpecification {
    name: string;
    description: string;
    architectureDesign?: ArchitecturalDesign;
    cybersecurityRequirements?: CybersecurityRequirement[];
}
