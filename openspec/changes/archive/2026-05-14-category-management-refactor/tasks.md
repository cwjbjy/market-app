## 1. 路由配置

- [x] 1.1 在 `pages.json` 的 `vegetable` 分包中新增 `category/manage` 页面路由，标题为"分类管理"

## 2. verticalTabs 组件清理

- [x] 2.1 移除 `currentType` prop 定义
- [x] 2.2 移除分类项的编辑图标模板（`.vtabs__cat-edit`）
- [x] 2.3 移除菜品 `number-pick` 的 `v-if="currentType === 0"` 条件，使其始终显示
- [x] 2.4 移除编辑分类弹窗模板（`.dialog-mask` 及其内容）
- [x] 2.5 移除编辑相关 script 逻辑（`showEditDialog`、`editingCategory`、`editName`、`editPreviewImage`、`editUploadedImage`、`openEditDialog`、`closeEditDialog`、`chooseImage`、`compressImage`、`uploadImage`、`saveEdit`）
- [x] 2.6 移除 `updateCategory` 及相关不再使用的 import
- [x] 2.7 移除编辑弹窗相关样式（`.dialog-*`、`.vtabs__cat-edit`）

## 3. 首页工具栏重构

- [x] 3.1 移除"点单/编辑"分段控制器模板和相关样式
- [x] 3.2 移除 `items`、`currentType` 变量和 `onClickItem` 方法
- [x] 3.3 新增 [⚙️ 管理] 按钮，样式与 [➕ 添加] 协调（描边风格），点击跳转至 `/vegetable/category/manage`
- [x] 3.4 移除传递给 `verticalTabs` 的 `current-type` prop

## 4. 分类管理页

- [x] 4.1 创建 `vegetable/category/manage.vue`，从 marketStore 获取分类数据
- [x] 4.2 实现分类列表展示：圆形图标、分类名称、菜品数量（N道）
- [x] 4.3 每个分类项添加编辑按钮，点击弹出编辑弹窗
- [x] 4.4 编辑弹窗支持修改名称和更换图片（复用 verticalTabs 中的选图、压缩、上传流程）
- [x] 4.5 实现保存逻辑：校验名称非空，调用 `updateCategory`，刷新数据
- [x] 4.6 页面导航栏显示"分类管理"标题和返回按钮
