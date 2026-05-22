# Design: 首页菜品搜索

## Component Tree

```
index.vue
├── toolbar
│   ├── [NEW] uni-easyinput (搜索框, prefixIcon="search")
│   └── toolbar-right
│       ├── 添加按钮
│       └── 管理按钮
└── verticalTabs.vue
    ├── props: searchQuery: string
    ├── filteredMarket (computed)
    │     market
    │       .map(cat → { ...cat, foods: cat.foods.filter(matchName) })
    │       .filter(cat → cat.foods.length > 0)
    ├── 左侧分类栏 → filteredMarket
    ├── 右侧菜品列表 → filteredMarket
    └── [NEW] 空状态占位 (filteredMarket.length === 0)
```

## Data Flow

```
  keyword (ref)
    │ watch + 300ms debounce
    ▼
  debouncedKeyword (ref)
    │ prop
    ▼
  verticalTabs: searchQuery
    │ computed
    ▼
  filteredMarket
    │ template
    ▼
  左侧栏 + 右侧列表 渲染
```

## Matching Algorithm

```
function matchName(name: string, query: string): boolean
  n = name.toLowerCase()
  q = query.toLowerCase().trim()
  if !q       → true   (空搜索显示全部)
  if n.includes(q) → true (子串匹配)
  if levenshtein(n, q) <= 1 → true (单字容错)
  → false
```

Levenshtein 距离使用标准动态规划实现，O(m×n)。阈值固定为 1，容忍一个字符的增/删/改。

### 匹配示例

| 搜索词 | 菜品名 | 命中方式 | 结果 |
|--------|--------|---------|------|
| "红烧" | "红烧肉" | includes | ✓ |
| "肉" | "红烧肉" | includes | ✓ |
| "红绕肉" | "红烧肉" | levenshtein=1 | ✓ |
| "糖醋" | "红烧肉" | — | ✗ |

## Toolbar Layout (方案 A)

```
┌──────────────────────────────────────────────────────┐
│  [🔍 搜索菜品................]    [+ 添加] [⚙ 管理]  │
└──────────────────────────────────────────────────────┘
```

- 搜索框 `flex: 1`，占据左侧剩余空间
- 按钮组固定在右侧
- 使用 `uni-easyinput` 组件: `prefixIcon="search"`, `clearable`, `placeholder="搜索菜品"`

## Empty State

当 `filteredMarket.length === 0` 时，显示居中的空状态：

```
┌──────────────────────────────────────┐
│                                      │
│           [🍽️ 空状态图标]            │
│          暂无相关菜品                 │
│          换个关键词试试吧             │
│                                      │
└──────────────────────────────────────┘
```

使用 `uni-icons` + 文字实现，无需额外图片资源。

## Edge Cases

| 场景 | 行为 |
|------|------|
| 搜索框为空 | `searchQuery === ''`, 不过滤, 显示完整 market |
| 输入全空格 | `trim()` 后为空, 视为空搜索 |
| 无匹配结果 | 显示空状态占位 |
| 匹配结果跨分类 | 只显示有匹配菜品的分类, 左侧栏同步更新 |
| 清空搜索 | `uni-easyinput` 自带清除按钮, 清空后恢复完整视图 |
| 搜索时滚动位置 | `watch(filteredMarket)` 触发 `calculatePositions()` 重新计算 |

## Scrolling / Category Positions

现有 `calculatePositions()` 已在 `watch(market, ...)` 和 `onMounted` 时调用。新增 `watch(filteredMarket, ...)` 也触发重新计算，确保左右联动滚动正确。
