# Computed 是純計算，不該有副作用

> 分類：Vue 3 響應式 | 來源：2.2 Computed vs Methods 練習

## 核心原則

**Computed 的職責是「根據現有的資料，算出一個新的值」。**

它不該做任何「額外的事」——不改資料、不呼叫 API、不寫 log。這些「額外的事」叫做**副作用（Side Effects）**。

## 什麼是副作用？

```js
// 純計算（沒有副作用）— 只讀取資料，回傳結果
const total = computed(() => {
  return items.value.reduce((sum, i) => sum + i.price, 0);
});

// 有副作用 — 除了計算，還做了「別的事」
const total = computed(() => {
  const sum = items.value.reduce((sum, i) => sum + i.price, 0);
  console.log('total changed');       // 副作用：寫 log
  localStorage.setItem('total', sum); // 副作用：寫 storage
  otherRef.value = sum;               // 副作用：改別的資料
  return sum;
});
```

## 為什麼 computed 不該有副作用？

### 1. 執行時機不可預測

Vue 會在依賴變化時重新計算 computed，但**什麼時候算、算幾次**由 Vue 決定。如果你在 computed 裡發 API 請求，可能會重複發送。

### 2. 快取機制會導致副作用不執行

如果依賴沒變，computed 直接回傳快取值，**不會重新執行函式**。你放在裡面的副作用就不會被觸發，造成行為不一致。

### 3. 產生無限迴圈

```js
// 危險！computed 裡改了 ref，ref 變了觸發 computed 重算，無限迴圈
const doubled = computed(() => {
  count.value = count.value * 2;  // 改了依賴 → 觸發自己重算
  return count.value;
});
```

## 副作用該放哪裡？

| 我要做的事 | 該用什麼 | 範例 |
|-----------|---------|------|
| 根據資料算出一個值 | `computed` | 篩選列表、平均值、格式化 |
| 值變了要寫 log | `watch` | 搜尋歷程記錄 |
| 值變了要呼叫 API | `watch` | 搜尋框 debounce 查詢 |
| 值變了要存 localStorage | `watch` | 持久化使用者設定 |
| 使用者點按鈕要做的事 | `method` | 加薪、刪除、送表單 |

## 實際對照

```js
// ❌ 錯誤：在 computed 裡記錄搜尋歷程（副作用）
const filteredList = computed(() => {
  const result = items.value.filter(i => i.name.includes(keyword.value));
  searchHistory.value.push(keyword.value); // 不該放這裡
  return result;
});

// ✅ 正確：computed 純計算，watch 負責副作用
const filteredList = computed(() => {
  return items.value.filter(i => i.name.includes(keyword.value));
});

watch(keyword, (newVal) => {
  searchHistory.value.push(newVal); // 副作用放 watch
});
```

## 三者分工總結

```
          ┌─────────────────────────────────────┐
          │           資料變化                    │
          └──────┬──────────────┬────────────────┘
                 │              │
                 ▼              ▼
          ┌──────────┐  ┌──────────────┐
          │ computed  │  │    watch     │
          │ 算出新的值 │  │ 做額外的事   │
          │ （純計算） │  │ （副作用）   │
          └──────────┘  └──────────────┘

          ┌─────────────────────────────────────┐
          │         使用者操作（click 等）         │
          └──────────────┬──────────────────────┘
                         │
                         ▼
                  ┌──────────────┐
                  │   method     │
                  │ 執行動作     │
                  │ （改資料）   │
                  └──────────────┘
```

> **口訣：computed 只讀不寫，watch 聽變做事，method 回應動作。**
