# 為什麼 sort 前要先 .slice()？

> 分類：JS 陣列操作 | 來源：2.2 Computed vs Methods 練習

## 問題

```js
const displayedEmployees = computed(() => {
  return employees.value.sort((a, b) => a.name.localeCompare(b.name));
  //                    ^^^^ 危險！直接改了原始陣列
});
```

`Array.sort()` 是 **in-place** 操作——它會直接修改原陣列，而不是回傳一個新的。

這在 Vue 的 computed 中特別危險，因為你改了 `employees.value` 的順序，等於改了原始資料。

## 後果

```
原始資料: [Alice, Bob, Charlie]
     ↓ sort()
原始資料變成: [Alice, Bob, Charlie]（字母排序後）
     ↓ 使用者切換排序為「薪資高→低」
原始資料又變成: [Charlie, Alice, Bob]
     ↓ 使用者點「重置」
     ↓ 但原始順序已經被破壞了，無法還原
```

## 解法

先用 `.slice()` 複製一份，再對副本排序：

```js
const displayedEmployees = computed(() => {
  return employees.value
    .slice()   // 複製一份新陣列（淺拷貝）
    .sort((a, b) => a.name.localeCompare(b.name));
    //    ^^^^ 這次排的是副本，原始資料不受影響
});
```

## 哪些方法會改原始陣列？哪些不會？

### 會改原始陣列（Mutating Methods）

| 方法 | 說明 |
|------|------|
| `sort()` | 排序 |
| `reverse()` | 反轉 |
| `splice()` | 插入/刪除/替換 |
| `push()` | 加到尾端 |
| `pop()` | 移除尾端 |
| `shift()` | 移除開頭 |
| `unshift()` | 加到開頭 |

### 不會改原始陣列（Non-Mutating Methods）

| 方法 | 說明 |
|------|------|
| `slice()` | 複製（部分或全部） |
| `filter()` | 篩選，回傳新陣列 |
| `map()` | 轉換，回傳新陣列 |
| `concat()` | 合併，回傳新陣列 |
| `find()` | 找一個元素 |
| `reduce()` | 累計運算 |

### 規則

> **在 computed 裡，永遠只用 Non-Mutating Methods。**
> 如果一定要用 sort 或 reverse，先 `.slice()` 複製。

## 其他複製方式

```js
// 以下三種效果相同（淺拷貝）
const copy1 = arr.slice();
const copy2 = [...arr];
const copy3 = Array.from(arr);
```

在 Vue 的 computed 中，三種都可以用，選你覺得最易讀的。
