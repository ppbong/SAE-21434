/**
 * 组件功能（Component Function）
 *
 * @property {string} name - 功能名称
 * @property {string} code - 功能代码（例：FUNC-001）
 * @property {string} description - 功能描述
 * @property {string} category - 功能分类
 */
export interface ComponentFunction {
    name: string;
    code: string;
    description: string;
    category?: string;
}
/**
 * 组件接口（Component Interface）
 *
 * @property {string} name - 接口名称
 * @property {string} code - 接口代码（例：INTF-001）
 * @property {string} description - 接口描述
 * @property {string} category - 接口分类
 */
export interface ComponentInterface {
    name: string;
    code: string;
    description: string;
    category?: string;
}
/**
 * 组件交互（Component Interaction）
 *
 * @property {string} name - 交互名称
 * @property {string} code - 交互代码（例：INTA-001）
 * @property {string} description - 交互描述
 * @property {string} category - 交互分类
 */
export interface ComponentInteraction {
    name: string;
    code: string;
    description: string;
    category?: string;
}
/**
 * 组件（Component）
 *
 * @property {string} name - 组件名称
 * @property {string} code - 组件代码（例：COMP-001）
 * @property {string} description - 组件描述
 * @property {string} category - 组件分类（例如：传感器、执行器、中间件、数据库、处理器、控制器等）
 * @property {ComponentFunction[]} functions - 组件包含的功能
 * @property {ComponentInterface[]} interfaces - 组件包含的接口
 * @property {ComponentInteraction[]} interactions - 组件包含的交互
 * @property {boolean} isOutOfContextComponent - 是否为上下文无关组件（例如：传感器、执行器等）
 * @property {boolean} isOffTheShelfComponent - 是否为现成组件（例如：数据库、消息队列等）
 */
export interface Component {
    name: string;
    code: string;
    description: string;
    category?: string;
    functions?: ComponentFunction[];
    interfaces?: ComponentInterface[];
    interactions?: ComponentInteraction[];
    isOutOfContextComponent?: boolean;
    isOffTheShelfComponent?: boolean;
}
