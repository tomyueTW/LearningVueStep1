# 2.2 Computed vs Methods

> 週次：第二週 | 狀態：🔄 進行中

## 學習目標

理解計算屬性的快取機制，學會在正確的場景使用 computed 或 method。

## 重點知識

### Computed（計算屬性）

```js
import { ref, computed } from 'vue';

const items = ref([
  { id: 1, name: 'Apple', visible: true },
  { id: 2, name: 'Banana', visible: false },
  { id: 3, name: 'Cherry', visible: true },
]);

// computed 會快取結果，只有依賴的資料變更時才重新計算
const visibleItems = computed(() => {
  return items.value.filter(item => item.visible);
});
```

### Method（方法）

```js
// method 每次呼叫都會重新執行
function getVisibleItems() {
  return items.value.filter(item => item.visible);
}
```

### 何時用 Computed？何時用 Method？

| 場景 | 選擇 | 原因 |
|------|------|------|
| 資料篩選/轉換 | `computed` | 有快取，依賴不變時不重算 |
| 需要傳入參數 | `method` | computed 不接受參數 |
| 事件處理 | `method` | 回應使用者操作 |
| Template 中多次引用同一結果 | `computed` | 只計算一次 |

### visibleTags 的案例

```js
// 推薦：使用 computed
const visibleTags = computed(() => {
  return tags.value.filter(tag => tag.visible);
});

// 不推薦：使用 method（template 每次渲染都會重新執行）
function getVisibleTags() {
  return tags.value.filter(tag => tag.visible);
}
```

## 練習作業

實作一個帶有搜尋過濾功能的清單，比較 method 與 computed 的效能差異。

- [ ] 練習 1：建立一個含有 20+ 筆資料的清單
- [ ] 練習 2：用 `computed` 實作搜尋過濾
- [ ] 練習 3：用 `method` 實作相同的搜尋過濾
- [ ] 練習 4：在 template 中多次引用同一結果，觀察 console.log 的執行次數差異

## 自我檢核

- [ ] 能解釋 computed 的快取機制
- [ ] 能判斷一段邏輯該用 computed 還是 method
- [ ] 能解釋 watch 與 computed 的差異
- [ ] 能在 Vue DevTools 中觀察 computed 的變化
- [ ] 能解釋為什麼 visibleTags 適合用 computed

## 學習筆記

（完成學習後在此記錄心得與發現）
