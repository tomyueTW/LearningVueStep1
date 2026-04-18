以下是為你規劃的 **4 週衝刺計畫**：

## 📅 第一週：核心語法與 JS 現代化

**目標：** 看懂 `template` 裡的每一行邏輯，消除對「語法糖」的陌生感。

- **1.1 JS 表達式強化 (ES6+)**
    - **重點：** Template literals (反引號)、Ternary operator (三元運算)、Array Methods (map, filter, find)。
    - **練習：** 將舊有的 PHP 或 ExtJS 邏輯嘗試用簡短的 JS 一行式（One-liners）改寫。
- **1.2 Vue Template 指令**
    - **重點：** `v-for` 的正確用法與 `:key` 的重要性（Virtual DOM 原理）、`v-bind` 與 `v-on` 的縮寫。
    - **練習：** 實作一個「動態標籤列表」，根據標籤的 status 顯示不同的顏色。

---

## 📅 第二週：Vue 3 組件與資料流 (Reactivity)

**目標：** 理解 Vue 3 與 ExtJS 的本質差異（從操作 DOM 轉向操作 Data）。

- **2.1 Composition API (Setup)**
    - **重點：** `ref` vs `reactive`（響應式原理）、`props` 的單向資料流、`emit` 事件傳遞。
    - **練習：** 把你文件中的 `<q-chip>` 邏輯封裝成一個獨立的 `TagComponent.vue`。
- **2.2 Computed vs Methods**
    - **重點：** 什麼時候該用計算屬性（Cache 緩存機制）？文件中的 `visibleTags` 應該寫在 computed 還是 method？
    - **練習：** 實作一個帶有搜尋過濾功能的清單，比較使用 method 與 computed 在效能上的差異。

---

## 📅 第三週：Quasar 與 UI 組件思維

**目標：** 熟悉企業級 UI 框架的封裝邏輯，提升開發速度。

- **3.1 Quasar 核心組件 (Q-Table & Q-Chip)**
    - **重點：** 閱讀 [Quasar 官方文件](https://quasar.dev/)。重點看 **Scoped Slots (作用域插槽)**，這是你在 `q-table` 中自定義欄位（如你的標籤列）的核心。
    - **練習：** 建立一個 Quasar Table，並在特定欄位實作自定義的 HTML 結構。
- **3.2 CSS 混合模式 (BEM + Tailwind)**
    - **重點：** 理解 `tw-m-0` 這種 Utility Class 的快速佈局，以及如何透過 BEM 命名維持元件的獨立樣式。

---

## 📅 第四週：實戰演練 (VibeGrid 或 AI Orchestrator)

**目標：** 將所學應用到你的個人專案中。

- **4.1 專案起手式**
    - 使用 Quasar CLI 初始化你的 **VibeGrid (16-pad drum machine)**。
    - **技術挑戰：** 練習用 `v-for` 渲染 16 個格子，並使用一個統一的 state 管理每個格子的狀態。
- **4.2 敏捷流程模擬 (Scrum)**
    - 將你的 AI Task Orchestrator 計畫拆解成 User Stories。
    - 每天練習寫一小段 Vue 組件，並嘗試用 Vue DevTools 進行調試。

---

**每一項目製作一份學習檢核文件 存於 @docs/articles 資料夾底下**