# 3.2 CSS 混合模式 (BEM + Tailwind)

> 週次：第三週 | 狀態：🔲 未開始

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

- [ ] 練習 1：使用 BEM 命名建立一個卡片元件的樣式結構
- [ ] 練習 2：使用 Tailwind utility class 完成卡片的佈局與間距
- [ ] 練習 3：在 Vue 的 `<style scoped>` 中實作 BEM 樣式
- [ ] 練習 4：比較純 Tailwind 與 BEM + Tailwind 混合寫法的可讀性

## 自我檢核

- [ ] 能解釋 BEM 的 Block / Element / Modifier 命名規則
- [ ] 能使用 Tailwind 常用的 utility class（margin, padding, flex）
- [ ] 能說明 `<style scoped>` 的作用與限制
- [ ] 能判斷何時用 BEM、何時用 Tailwind
- [ ] 能在專案中一致地混合使用兩種方式

## 學習筆記

（完成學習後在此記錄心得與發現）
