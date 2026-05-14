## ADDED Requirements

### Requirement: Category management page entry
首页 SHALL 在工具栏提供"管理"按钮，点击后跳转至分类管理页面。

#### Scenario: Navigate to management page
- **WHEN** 用户在首页点击 [⚙️ 管理] 按钮
- **THEN** 系统导航至 `vegetable/category/manage` 分类管理页面

### Requirement: Category list display
分类管理页 SHALL 展示所有分类的列表，每项包含分类图标、名称和菜品数量。

#### Scenario: View all categories
- **WHEN** 用户进入分类管理页面
- **THEN** 系统展示所有分类，每项显示圆形图标、分类名称和菜品数量（格式：N道）

### Requirement: Edit category
分类管理页 SHALL 支持编辑分类的名称和图片。

#### Scenario: Open edit dialog
- **WHEN** 用户点击某分类的编辑按钮
- **THEN** 系统弹出编辑弹窗，预填当前分类名称并显示当前分类图片

#### Scenario: Save category changes
- **WHEN** 用户在编辑弹窗中修改名称或更换图片后点击"保存"
- **THEN** 系统调用 `updateCategory` 接口更新分类，关闭弹窗并刷新列表

#### Scenario: Empty name validation
- **WHEN** 用户在编辑弹窗中清空分类名称后点击"保存"
- **THEN** 系统提示"请输入分类名称"，不提交请求

### Requirement: Index toolbar refactor
首页 SHALL 移除"点单/编辑"分段控制器，仅保留"添加"按钮并新增"管理"按钮。

#### Scenario: Simplified toolbar
- **WHEN** 用户查看首页工具栏
- **THEN** 系统展示 [➕ 添加] 和 [⚙️ 管理] 两个按钮，不展示模式切换控件

### Requirement: verticalTabs edit mode removal
`verticalTabs` 组件 SHALL 移除 `currentType` prop 及所有编辑模式相关 UI 和逻辑。

#### Scenario: Category items without edit icons
- **WHEN** 用户查看首页左侧分类栏
- **THEN** 每个分类项仅展示图标和名称，无编辑图标

#### Scenario: Food cards always show quantity picker
- **WHEN** 用户查看首页菜品列表
- **THEN** 每道菜品下方始终展示数量选择器 `number-pick`，不受编辑模式影响
