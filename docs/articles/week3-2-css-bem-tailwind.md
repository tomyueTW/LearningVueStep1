# 3.2 CSS 混合模式 (BEM + Tailwind)

> 週次：第三週 | 狀態：✅ 完成 (2026-06-13)

## 實作對應檔案

| 檔案 | 內容 |
|------|------|
| `src/pages/Exercise3-2.vue` | Demo：書籍卡片，示範 `tw-*` 排版 + BEM（`.book-card__*`）結構/狀態樣式 |
| `src/pages/Exercise3-2-practice.vue` | 練習：使用者個人卡片（含 TODO 1~5 待完成） |

## 專案 Tailwind 設定（v3，`tw-` 前綴）

本專案實際安裝 Tailwind v3.4，重點設定：

- `tailwind.config.js`：`prefix: 'tw-'`（class 寫成 `tw-flex`），`corePlugins.preflight: false`（關閉 reset，避免與 Quasar 衝突），`content` 掃描 `index.html` 與 `src/**`
- `postcss.config.js`：掛 `tailwindcss` + `autoprefixer`
- `src/css/tailwind.css`：`@tailwind base/components/utilities`，於 `main.js` 匯入
- 註：config 用 `module.exports`（專案 `package.json` 為 `type: commonjs`）

## 學習目標

理解 Utility Class 的快速佈局方式，以及如何透過 BEM 命名維持元件的獨立樣式。

## 重點知識

### Tailwind Utility Class

Tailwind 使用預定義的 class 來快速設定樣式，不需要撰寫自定義 CSS。

```html
<!-- 常見的 Utility Class -->
<div class="tw-m-0 tw-p-4 tw-flex tw-items-center tw-gap-2">
  <span class="tw-text-sm tw-font-bold tw-text-gray-700">標題</span>
</div>
```

**常用分類：**
| 類別 | 範例 | 說明 |
|------|------|------|
| Margin | `tw-m-0`, `tw-mt-2`, `tw-mx-auto` | 外距 |
| Padding | `tw-p-4`, `tw-px-2`, `tw-py-1` | 內距 |
| Flex | `tw-flex`, `tw-items-center`, `tw-justify-between` | 彈性佈局 |
| Text | `tw-text-sm`, `tw-font-bold`, `tw-text-gray-700` | 文字樣式 |
| Display | `tw-hidden`, `tw-block`, `tw-inline-flex` | 顯示模式 |

### BEM 命名規範

BEM = Block, Element, Modifier，用於維持元件樣式的獨立性。

```css
/* Block */
.tag-list { }

/* Element（用雙底線連接） */
.tag-list__item { }
.tag-list__title { }

/* Modifier（用雙連字號連接） */
.tag-list__item--active { }
.tag-list__item--disabled { }
```

```html
<div class="tag-list">
  <h3 class="tag-list__title">標籤列表</h3>
  <div class="tag-list__item tag-list__item--active">
    啟用的標籤
  </div>
</div>
```

### 混合使用策略

```html
<!-- BEM 負責元件結構，Tailwind 負責微調 -->
<div class="tag-list tw-p-4">
  <div class="tag-list__item tw-flex tw-items-center tw-gap-2">
    <span class="tag-list__label tw-text-sm">Vue</span>
  </div>
</div>
```

**原則：**
- **BEM**：用於元件層級的樣式封裝（有語意的結構）
- **Tailwind**：用於快速調整間距、對齊等佈局細節

## 練習作業

- [x] 練習 1：使用 BEM 命名建立一個卡片元件的樣式結構
- [x] 練習 2：使用 Tailwind utility class 完成卡片的佈局與間距
- [x] 練習 3：在 Vue 的 `<style scoped>` 中實作 BEM 樣式
- [x] 練習 4：比較純 Tailwind 與 BEM + Tailwind 混合寫法的可讀性

## 自我檢核

- [x] 能解釋 BEM 的 Block / Element / Modifier 命名規則
- [x] 能使用 Tailwind 常用的 utility class（margin, padding, flex）
- [x] 能說明 `<style scoped>` 的作用與限制
- [x] 能判斷何時用 BEM、何時用 Tailwind
- [x] 能在專案中一致地混合使用兩種方式

## 學習筆記

### 心得與發現（2026-06-13）

#### 1. 兩種 CSS 的分工（這次練習的核心）

| 工具 | 負責 | 範例 |
|------|------|------|
| Tailwind `tw-*` | 佈局、間距、對齊（沒語意的微調） | `tw-flex tw-items-center tw-gap-3 tw-p-4` |
| BEM `<style scoped>` | 有語意的元件結構與狀態 | `.user-card__status--online { background: #4caf50 }` |

> 口訣：**排版交給 Tailwind，元件樣式與狀態交給 BEM。**

#### 2. BEM 三層命名

```
.user-card              → Block（元件本身）
.user-card__status      → Element（元件內的部件，雙底線）
.user-card__status--online → Modifier（狀態變化，雙連字號）
```

SCSS 裡用 `&` 巢狀寫 Modifier 最乾淨：
```scss
.user-card__status {
  /* 共用樣式 */
  &--online  { background: #4caf50; }
  &--away    { background: #ff9800; }
  &--offline { background: #9e9e9e; }
}
```

#### 3. 踩雷與提醒

- **`tw-p-4` 容易漏**：排版時只記得 flex/gap，忘了 padding，內容就會貼著邊框。padding 放外層 Block 或內層 body 都可以。
- **`<style scoped>`**：BEM class 只作用在本元件，不會污染全域；這也是為什麼能放心用 `.user-card` 這種短名稱。
- **Tailwind preflight 關閉**：本專案 `corePlugins.preflight: false`，避免 Tailwind 的 reset 蓋掉 Quasar 樣式。

#### 4. 純 Tailwind vs 混合寫法的可讀性

- 純 Tailwind：class 會很長（`tw-flex tw-items-center tw-gap-3 tw-p-4 tw-rounded tw-border ...`），但改樣式不用跳檔。
- BEM + Tailwind：結構/狀態收進有語意的 class，template 較乾淨，狀態變化（modifier）也好維護。
- 本練習結論：**重複出現、有狀態的元件 → BEM；一次性的排版微調 → Tailwind。**
