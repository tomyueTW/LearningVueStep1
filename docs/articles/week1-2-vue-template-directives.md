# 1.2 Vue Template 指令

> 週次：第一週 | 狀態：🔄 進行中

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

（完成學習後在此記錄心得與發現）
