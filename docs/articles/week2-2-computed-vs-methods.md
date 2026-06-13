# 2.2 Computed vs Methods

> 週次：第二週 | 狀態：✅ 完成 (2026-06-13)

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

- [x] 練習 1：建立一個含有 20+ 筆資料的清單
- [x] 練習 2：用 `computed` 實作搜尋過濾
- [x] 練習 3：用 `method` 實作相同的搜尋過濾
- [x] 練習 4：在 template 中多次引用同一結果，觀察 console.log 的執行次數差異

## 自我檢核

- [x] 能解釋 computed 的快取機制
- [x] 能判斷一段邏輯該用 computed 還是 method
- [x] 能解釋 watch 與 computed 的差異
- [x] 能在 Vue DevTools 中觀察 computed 的變化
- [x] 能解釋為什麼 visibleTags 適合用 computed

## 學習筆記

### 實作對應檔案

| 檔案 | 內容 |
|------|------|
| `src/pages/Exercise2-2.vue` | computed vs method 效能比較 Demo（執行次數計數器） |
| `src/pages/Exercise2-2-practice.vue` | 員工儀表板練習（搜尋 + 篩選 + 排序 + 統計 + watch） |

### 心得與發現（2026-06-13）

#### 1. computed 快取 vs method 每次重算（眼見為憑）

在 `Exercise2-2.vue` 用計數器驗證：template 中各引用 3 次。
- **computed**：每次改 `searchText` 只印 **1 次**「computed 執行了」——依賴不變時直接回傳快取。
- **method**：每次 re-render 印 **3 次**「method 執行了」——因為被呼叫 3 次，沒有快取。

> 結論：純粹由資料推導出來的「值」用 computed；要回應使用者操作的「動作」用 method。

#### 2. 先 filter 再 sort，sort 前一定要 `.slice()`

```js
result = result.slice().sort((a, b) => ...)
```
`sort()` 會**就地修改**原陣列。少了 `.slice()` 就會改到 `employees.value` 的原始順序，破壞資料。

#### 3. method 要改原始資料，不能改 computed 的結果

`raiseAll` 加薪時，先用 `displayedEmployees`（computed 篩選結果）取得 id 清單，
再回 `employees.value`（原始 ref）修改 salary——computed 是唯讀推導值，不能直接改。

#### 4. computed / method / watch 的分工

| 工具 | 用途 | 本練習案例 |
|------|------|-----------|
| `computed` | 由依賴推導出的值（有快取） | `displayedEmployees`、`averageSalary`、`topEarner` |
| `method` | 回應使用者操作的動作 | `raiseAll`、`resetSalaries` |
| `watch` | 監聽變化做副作用（log / API） | 記錄搜尋歷程到 `searchHistory` |
