# 1.2 Vue Template 指令

> 週次：第一週 | 狀態：✅ 完成 (2026-04-24)

## 學習目標

掌握 Vue template 中最常用的指令語法，理解 Virtual DOM 的運作原理。

## 重點知識

### v-for 與 :key

- `v-for` 用於迴圈渲染列表
- `:key` 是 Virtual DOM diff 演算法的關鍵，必須提供唯一值

```html
<!-- 正確：使用唯一 id 作為 key -->
<div v-for="item in items" :key="item.id">
  {{ item.name }}
</div>

<!-- 錯誤：使用 index 作為 key（當列表會變動時） -->
<div v-for="(item, index) in items" :key="index">
  {{ item.name }}
</div>
```

**為什麼 :key 很重要？**
- Vue 使用 Virtual DOM 來最小化實際 DOM 操作
- `:key` 讓 Vue 能精準追蹤每個節點的身份
- 沒有正確的 key，列表重排時可能產生渲染錯誤

### v-bind 與 v-on 的縮寫

```html
<!-- v-bind 完整寫法 -->
<img v-bind:src="imageUrl" />
<!-- 縮寫 -->
<img :src="imageUrl" />

<!-- v-on 完整寫法 -->
<button v-on:click="handleClick">Click</button>
<!-- 縮寫 -->
<button @click="handleClick">Click</button>
```

### 條件渲染

```html
<!-- v-if / v-else-if / v-else -->
<span v-if="status === 'active'" class="text-green">啟用</span>
<span v-else-if="status === 'pending'" class="text-orange">待審</span>
<span v-else class="text-red">停用</span>

<!-- v-show（切換 display，不移除 DOM） -->
<div v-show="isVisible">我會被隱藏但不會被移除</div>
```

## 練習作業

實作一個「動態標籤列表」，根據標籤的 status 顯示不同的顏色。

- [ ] 練習 1：建立一個標籤陣列資料，包含 name 和 status 欄位
- [ ] 練習 2：使用 `v-for` 渲染標籤列表，搭配正確的 `:key`
- [ ] 練習 3：根據 status 動態綁定不同的 CSS class（使用 `:class`）
- [ ] 練習 4：加入一個按鈕，點擊後可切換標籤的 status

## 自我檢核

- [ ] 能解釋 v-if 與 v-show 的差異及適用場景
- [ ] 能正確使用 v-for 搭配 :key
- [ ] 能使用 v-bind 動態綁定屬性
- [ ] 能使用 v-on 綁定事件處理
- [ ] 能解釋 Virtual DOM 的基本運作概念

## 學習筆記

### 錯誤記錄（2026-04-20 練習）

#### 錯誤 1：v-if / v-else 中間不能插入其他元素

```html
<!-- 錯誤：v-if 和 v-else 之間插了 <q-separator>，導致 v-else 找不到配對 -->
<p v-if="filterStatus === 'all'">...</p>
<q-separator />              <!-- 這行打斷了 v-if / v-else 的連結 -->
<p v-else-if="...">...</p>

<!-- 正確：v-if / v-else-if / v-else 必須是連續的兄弟元素 -->
<p v-if="filterStatus === 'all'">...</p>
<p v-else-if="filterStatus === 'want'">...</p>
<p v-else>...</p>
<q-separator />              <!-- 放在整組條件之後 -->
```

#### 錯誤 2：布林屬性不需要 v-bind

```html
<!-- 錯誤：:clickable 等於 v-bind:clickable，會去找一個叫 clickable 的變數 -->
<q-chip :clickable>

<!-- 正確：布林屬性直接寫名字，出現即為 true -->
<q-chip clickable>
```

#### 錯誤 3：v-for 迭代出來的項目不需要 .value

```js
// 錯誤：book 是從 v-for 解包出來的普通物件
book.value.status

// 正確：直接存取屬性
book.status
```

#### 錯誤 4：函式參數是普通值，不是 ref；JS 陣列用 .length 不是 .count()

```js
// 錯誤：status 是傳進來的字串，不是 ref；陣列沒有 .count() 方法
books.value.filter(a => a.status === status.value).count()

// 正確
books.value.filter(a => a.status === status).length
```

---

### .value 使用時機整理

| 情境 | 需要 `.value`？ | 範例 |
|------|:--------------:|------|
| `ref` 在 `<script>` 中存取 | **要** | `filterStatus.value`, `books.value` |
| `ref` 在 `<template>` 中使用 | **不要** | `{{ filterStatus }}`, `v-if="filterStatus === 'all'"` |
| `computed` 在 `<script>` 中存取 | **要** | `filteredBooks.value` |
| `computed` 在 `<template>` 中使用 | **不要** | `v-for="book in filteredBooks"` |
| 函式參數（普通值） | **不要** | `function fn(status) { ... status ... }` |
| `v-for` 迭代出來的項目 | **不要** | `v-for="book in books"` → `book.title` |
| `reactive` 物件 | **不要** | `const state = reactive({...})` → `state.name` |

**口訣：只有 `ref` / `computed` 本身在 `<script>` 裡才需要 `.value`，其他情況都不需要。**
