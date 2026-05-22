# Proposal: 首页菜品搜索

## Summary

在首页 `pages/index/index.vue` 工具栏区域新增搜索功能，支持根据菜品名称进行模糊匹配（子串匹配 + 单字容错）。

## Motivation

当前首页通过左侧分类栏 + 右侧菜品列表浏览菜品，没有搜索能力。当分类和菜品数量增多时，用户难以快速找到目标菜品。

## Scope

- **In**: 工具栏搜索框、客户端模糊匹配、搜索过滤展示、空状态占位
- **Out**: 拼音匹配（不引入第三方库）

## 明确说明

- **不需要后端 API**：所有数据已通过 `getFood()` 加载至 `marketStore.market`，搜索为纯前端过滤，不发起任何网络请求
- **不需要搜索历史**：搜索为即时过滤，不持久化搜索记录，不显示历史列表

## Approach

纯客户端实现。数据已在 `marketStore.market` 中全量加载，搜索时对 `food.name` 进行子串匹配和 Levenshtein 单字容错匹配，过滤后通过 prop 传入 `verticalTabs` 组件。

## Affected Files

| File                                                   | Change                                        |
| ------------------------------------------------------ | --------------------------------------------- |
| `pages/index/index.vue`                                | 工具栏新增 `uni-easyinput` 搜索框、防抖 300ms |
| `pages/index/components/verticalTabs/verticalTabs.vue` | 新增 `searchQuery` prop、过滤逻辑、空状态     |

## Risks

- **极低**: 纯客户端过滤，不影响现有数据流
- 搜索框不影响原有无搜索时的展示（空 query 时走原逻辑）
