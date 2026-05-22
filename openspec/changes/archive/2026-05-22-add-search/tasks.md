# Tasks: 首页菜品搜索

## Implementation Order

### 1. 实现匹配算法工具函数
- **File**: `utils/match.ts` (新建)
- **Content**: `levenshtein()` 距离计算 + `matchName()` 匹配函数
- **Why first**: 纯函数，无依赖，可独立完成

### 2. verticalTabs 组件改造
- **File**: `pages/index/components/verticalTabs/verticalTabs.vue`
- **Changes**:
  - 新增 `searchQuery` prop (String, default '')
  - 新增 `filteredMarket` computed (基于 `matchName` 过滤)
  - 模板中 `market` → `filteredMarket` (左侧栏、右侧列表、section-title count)
  - 新增空状态 `<view v-if="!filteredMarket.length">` 占位区
  - 新增 `watch(filteredMarket)` 触发 `calculatePositions()`
  - `current` 索引切换时基于 `filteredMarket.length` 做边界保护

### 3. 首页工具栏新增搜索框
- **File**: `pages/index/index.vue`
- **Changes**:
  - 新增 `keyword` ref + `debouncedKeyword` ref + `watch` 防抖 300ms
  - 工具栏引入 `uni-easyinput`，`prefixIcon="search"`, `v-model="keyword"`
  - `<verticalTabs :searchQuery="debouncedKeyword" />`
  - 调整 `.toolbar` 样式为 `justify-content: flex-start` + 搜索框 `flex:1`

### 4. 验证
- 空搜索 → 显示全部
- 输入关键词 → 实时过滤
- 单字容错 → "红绕肉" 匹配 "红烧肉"
- 清空搜索 → 恢复全部
- 无匹配 → 空状态占位
- 左侧分类栏联动正确
- 滚动位置计算正确
