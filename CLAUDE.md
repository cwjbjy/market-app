# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a UniApp Vue 3 application ("爱情厨房" - Love Kitchen) for multi-platform deployment (H5, WeChat Mini Program, App). It's a food ordering/recipe management system with a market, order management, and user account features.

## Development Commands

```bash
# Lint and fix code
yarn lint
```

**Note:** This project uses HBuilderX for building/running. Use HBuilderX IDE to:

- Run to H5 browser: `运行 > 运行到浏览器 > Chrome`
- Run to WeChat Mini Program: `运行 > 运行到小程序模拟器 > 微信开发者工具`
- Build for production: `发行 > 小程序-微信` or `发行 > H5`

## Architecture

### Directory Structure

```
├── components/          # Reusable components (e.g., number-pick)
├── pages/               # Main pages (index, order, user)
│   └── index/components/# Page-specific components
├── vegetable/           # Sub-package for recipe/vegetable management
│   └── index/hooks/     # Vue composition hooks
├── store/               # Pinia state management
├── service/             # API service layer
├── interceptors/        # Request/route interceptors
├── utils/               # Utility functions (request, common, url)
├── common/              # Shared constants (event bus names)
├── static/              # Static assets (images, tab icons)
└── uni_modules/         # UniApp modules and plugins
```

### Key Architectural Patterns

**State Management (Pinia):**

- Stores are in `store/` directory
- Uses `pinia-plugin-persistedstate` for H5 platform persistence
- Main stores: `market` (food data), `order` (shopping cart), `index` (index page state)
- Store state is typically initialized with `value: 0` on food items for quantity tracking

**Service Layer:**

- All API calls are in `service/` directory
- Type definitions are co-located with services (e.g., `market_type.ts`)
- Uses a custom Request wrapper in `utils/request.ts` that wraps `uni.request`
- API methods follow REST-like patterns: `getFood()`, `addFood()`, `updateFood()`, `deleteFood()`

**Request Interceptors:**

- `interceptors/request.ts` adds base URL to all requests
- Development API: `http://127.0.0.1:9001/api`
- Production API: `https://cookbook.caowj.top/api`
- Token authentication is commented out but ready to implement

**Event Bus:**

- Uses `uni.$emit()` and `uni.$on()` for cross-component communication
- Event constants are in `common/bus.ts`: `INDEX_REFRESH_HDATA`, `ORDER_REFRESH_HDATA`

**Image URL Handling:**

- Use `transformUrl()` from `utils/url.ts` to convert relative image URLs to full URLs
- This handles dev/prod environment differences

**Navigation:**

- Use `uni.navigateTo()` for sub-package pages (e.g., recipe creation)
- Use `uni.switchTab()` for main tab pages (index, order, user)
- Tab configuration is in `pages.json`

### Type System

- TypeScript with strict mode enabled
- Path alias `@/*` maps to project root
- Type definitions are in `service/*_type.ts` files
- Common interfaces:
  - `MarketResponse`: Category with foods array
  - `Food`: Basic food data (name, describe, burden, image)
  - `OrderFood`: Food with `_id` and `value` (quantity) fields

### Component Patterns

- Vue 3 Composition API with `<script setup>`
- Uses `uni-ui` components (uni-segmented-control, uni-icons, uni-badge, uni-popup)
- Component naming allows single-word names (eslint rule disabled)
- Props may not have default values (eslint rule disabled)
- Use `storeToRefs()` to destructure store refs while maintaining reactivity

### Styling

- SCSS with `uni.scss` for uni-app specific variables
- Uses `uni-scss` from uni_modules
- Platform-specific styles using conditional compilation:
  ```scss
  /* #ifdef MP-WEIXIN */
  /* #ifdef H5 */
  ```
- Tailwind classes or similar utility-first approaches are NOT used

### ESLint Configuration

- Allows `@ts-ignore` and non-null assertions
- Allows `this` alias as `that`
- Only `warn`, `error` console methods allowed (not `log` in production)
- Multi-word component names rule disabled

### Important Files

- `pages.json`: Page routing, tab bar configuration, sub-packages
- `manifest.json`: App configuration, platform-specific settings, WeChat appid
- `main.js`: App entry point, sets up Pinia, route/request interceptors
- `App.vue`: Root component, imports uni-scss
