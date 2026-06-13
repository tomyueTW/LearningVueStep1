# LearningVueStep1

> 從 ExtJS / PHP 背景轉向 **Vue 3 現代前端**的四週衝刺學習計畫。
> 每個主題都附帶可執行的 Demo 與練習，並有對應的學習檢核文件。

## 📚 技術棧

- **Vue 3**（Composition API, `<script setup>`）
- **Quasar** 2.x（企業級 UI 元件庫）
- **Tailwind CSS** v3（`tw-` 前綴，搭配 BEM）
- **Vite** 8（開發伺服器與打包）
- **SCSS**（`<style scoped>` + BEM 命名）

## 🗓️ 學習進度

| 週次 | 主題 | 狀態 |
|------|------|:----:|
| 第一週 | 核心語法與 JS 現代化（ES6+、Vue Template 指令） | ✅ 完成 |
| 第二週 | Vue 3 組件與資料流（Composition API、Computed vs Methods） | ✅ 完成 |
| 第三週 | Quasar 與 UI 組件思維（Q-Table、Scoped Slots、BEM + Tailwind） | ✅ 完成 |
| 第四週 | 實戰演練（VibeGrid / AI Orchestrator） | ⏭️ 跳過 |

> 完整進度與學習筆記見 [`docs/project-status.md`](docs/project-status.md)。

## 🎯 學會了什麼

- **JS ES6+**：template literals、三元運算、`map`/`filter`/`find`、解構、展開運算子
- **Vue Template**：`v-for` + `:key`、`v-bind`/`v-on` 縮寫、條件渲染、`.value` 使用時機
- **Composition API**：`ref` vs `reactive`、props 單向資料流、`emit` 事件傳遞
- **Computed vs Methods**：快取機制、`watch` 副作用、何時用哪個
- **Quasar**：`q-table` + Scoped Slots（`#body-cell-*`）、`q-chip`、`q-rating`
- **CSS**：BEM 命名（Block / Element / Modifier）+ Tailwind utility 的混合策略

## 🚀 啟動專案

```bash
# 安裝依賴
npm install

# 啟動開發伺服器（http://localhost:5173）
npm run dev

# 打包正式版
npm run build

# 預覽打包結果
npm run preview
```

### 切換要看的練習

本專案沒有路由，`src/App.vue` 直接匯入單一頁面。
想看哪個練習，就改 `App.vue` 的 import：

```vue
<script setup>
// 改成想看的頁面
import Exercise from './pages/Exercise3-2.vue';
</script>
```

## 📁 專案結構

```
.
├── docs/
│   ├── articles/              # 各週學習檢核文件（重點、練習、自我檢核、學習筆記）
│   ├── vue_note/              # 零散的 JS / Vue 觀念筆記
│   ├── execution-plans.md     # 四週衝刺計畫
│   └── project-status.md      # 進度追蹤
├── src/
│   ├── components/            # 可重用元件（BookChip、TaskCard…）
│   ├── pages/                 # 各週練習頁（ExerciseX-Y.vue / -practice.vue）
│   ├── css/tailwind.css       # Tailwind 進入點
│   └── main.js                # 應用程式進入點（掛載 Quasar + Tailwind）
├── tailwind.config.js         # Tailwind 設定（tw- 前綴、關閉 preflight）
├── postcss.config.js
└── vite.config.js
```

每個練習通常有兩個檔案：

- `ExerciseX-Y.vue` — **Demo**，完整可跑、用來理解概念
- `ExerciseX-Y-practice.vue` — **練習**，含 TODO 待填寫

## 📝 授權

個人學習用途。
