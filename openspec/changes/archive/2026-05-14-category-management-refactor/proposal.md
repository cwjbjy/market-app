## Why

当前首页通过"点单/编辑"分段控制器切换全局模式来管理分类，用户需要两步操作（先切模式，再点编辑图标），且编辑图标在所有分类上同时显示，视觉杂乱、容易误触。将分类管理分离到独立页面，首页专注点单，管理集中处理，交互更清爽高效。

## What Changes

- **BREAKING**: 移除首页"点单/编辑"分段控制器，`verticalTabs` 组件不再接收 `currentType` prop
- 首页工具栏新增 [⚙️ 管理] 按钮，跳转分类管理页
- 新建 `vegetable/category/manage` 分类管理页面，展示所有分类列表
- 管理页支持：编辑分类（名称+图片）
- 管理页不包含菜品展开列表（仅展示各分类下的菜品数量）
- 编辑分类弹窗从 `verticalTabs` 迁移至管理页

## Capabilities

### New Capabilities

- `category-management`: 分类管理页面，提供分类的查看和编辑功能，替代原有的首页内嵌编辑模式

### Modified Capabilities

<!-- No existing specs to modify -->

## Impact

- `pages/index/index.vue` — 移除分段控制器，新增管理按钮
- `pages/index/components/verticalTabs/verticalTabs.vue` — 移除 `currentType` prop 及编辑相关逻辑和 UI
- `vegetable/category/manage.vue` — 新增页面，含分类列表、编辑弹窗
- `pages.json` — 新增管理页路由
- 此需求改动不涉及新增接口
