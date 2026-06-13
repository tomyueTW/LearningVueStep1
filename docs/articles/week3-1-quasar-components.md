# 3.1 Quasar 核心組件 (Q-Table & Q-Chip)

> 週次：第三週 | 狀態：✅ 完成 (2026-06-13)

## 實作對應檔案

| 檔案 | 內容 |
|------|------|
| `src/pages/Exercise3-1.vue` | Demo：員工表格，示範 `#body-cell-status` / `#body-cell-tags` / `#body-cell-salary` 三個作用域插槽 |
| `src/pages/Exercise3-1-practice.vue` | 練習：書籍管理表格（含 TODO 1~4 待完成） |

## 學習目標

熟悉企業級 UI 框架的封裝邏輯，掌握 Scoped Slots 的核心概念。

## 重點知識

### Scoped Slots（作用域插槽）

Scoped Slots 是在 `q-table` 中自定義欄位的核心機制。

```html
<q-table :rows="rows" :columns="columns">
  <!-- 自定義 body cell：針對特定欄位 -->
  <template #body-cell-tags="props">
    <q-td :props="props">
      <q-chip
        v-for="tag in props.row.tags"
        :key="tag.id"
        :color="tag.color"
        text-color="white"
        size="sm"
      >
        {{ tag.label }}
      </q-chip>
    </q-td>
  </template>
</q-table>
```

**Slot 的命名規則：**
- `#body-cell-{column-name}`：自定義特定欄位的 cell
- `#body-cell`：自定義所有欄位的 cell
- `#header-cell-{column-name}`：自定義特定欄位的 header

### Q-Table 基本結構

```js
const columns = [
  { name: 'name', label: '名稱', field: 'name', align: 'left', sortable: true },
  { name: 'status', label: '狀態', field: 'status', align: 'center' },
  { name: 'tags', label: '標籤', field: 'tags', align: 'left' },
];

const rows = [
  { id: 1, name: 'Item A', status: 'active', tags: [{ id: 1, label: 'Vue', color: 'green' }] },
];
```

### Q-Chip 常用屬性

```html
<q-chip
  color="primary"
  text-color="white"
  icon="label"
  size="sm"
  removable
  @remove="onRemove"
>
  標籤文字
</q-chip>
```

## 練習作業

建立一個 Quasar Table，並在特定欄位實作自定義的 HTML 結構。

- [x] 練習 1：建立一個基本的 `q-table`，包含至少 4 個欄位
- [x] 練習 2：使用 Scoped Slot 自定義「標籤」欄位，渲染 `q-chip` 列表
- [x] 練習 3：加入排序與篩選功能
- [x] 練習 4：實作列的點擊事件與行選取功能

## 自我檢核

- [x] 能解釋 Scoped Slots 的運作原理
- [x] 能使用 `#body-cell-{name}` 自定義特定欄位
- [x] 能配置 q-table 的 columns 定義
- [x] 能使用 q-chip 的常用屬性與事件
- [x] 能閱讀 Quasar 官方文件找到所需的 API

## 參考資源

- [Quasar Q-Table 文件](https://quasar.dev/vue-components/table)
- [Quasar Q-Chip 文件](https://quasar.dev/vue-components/chip)

## 學習筆記

### 心得與發現（2026-06-13）

#### 1. Scoped Slot 自訂欄位的固定結構

```html
<template #body-cell-{欄位name}="props">
  <q-td :props="props">
    <!-- 自訂內容，用 props.row 取整列資料 -->
  </q-td>
</template>
```
- `#body-cell-{name}` 的 `{name}` 必須對應 `columns` 裡那欄的 `name`
- 外層**一定要包 `<q-td :props="props">`**，少了它會失去對齊/排序樣式
- `props.row` 是整列資料 → `props.row.status`、`props.row.tags`

#### 2. 物件對照表取代多重 v-if

狀態欄有三種值，與其寫一堆 `v-if/v-else`，不如用對照表：
```js
const statusMeta = {
  reading: { label: '閱讀中', color: 'blue' },
  done:    { label: '已讀完', color: 'green' },
  want:    { label: '想讀',   color: 'grey' },
};
```
template 直接 `statusMeta[props.row.status].color` 查值，乾淨好維護。

#### 3. `:model-value` vs `v-model`（唯讀顯示）

星等只是顯示、不需雙向綁定，所以用 `:model-value` + `readonly`，
而不是 `v-model`（= `:model-value` + `@update:model-value`）。

```html
<q-rating :model-value="props.row.rating" :max="5" readonly size="sm" color="amber" />
```

> 踩雷：編輯過程中若 `model-value` 暫時拿到 `undefined`，console 會噴
> `Invalid prop: type check failed for prop "modelValue"`，接上 `props.row.rating` 後即消失。

#### 4. q-table 內建功能用 props 開啟

- `:filter="filter"` + `#top-right` 搜尋框 → 全表模糊搜尋
- `sortable: true`（columns 內）→ 點欄位標題排序
- `:pagination="{ rowsPerPage: 5 }"` → 分頁
- `@row-click="(evt, row) => ..."` → 列點擊事件
