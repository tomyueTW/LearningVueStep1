# localeCompare — 字串排序的標準做法

> 分類：JS 字串操作 | 來源：2.2 Computed vs Methods 練習

## 問題

`Array.sort()` 需要一個比較函式，回傳值的規則是：

| 回傳值 | 意義 |
|--------|------|
| 負數 | a 排在 b 前面 |
| 0 | 不變 |
| 正數 | b 排在 a 前面 |

數字排序很簡單：`(a, b) => a - b`，但字串不能直接相減。

## 錯誤做法

```js
// 錯誤：字串不能相減，結果是 NaN
['Bob', 'Alice'].sort((a, b) => a - b);

// 可以動但有問題：只比較 ASCII，大小寫、中文排序會錯
['Bob', 'Alice'].sort((a, b) => a > b ? 1 : -1);
```

## 正確做法：localeCompare

```js
// localeCompare 回傳 -1, 0, 或 1，剛好符合 sort 的規則
['Bob', 'Alice', 'Charlie'].sort((a, b) => a.localeCompare(b));
// → ['Alice', 'Bob', 'Charlie']
```

## 用在物件陣列上

```js
const employees = [
  { name: 'Charlie' },
  { name: 'Alice' },
  { name: 'Bob' },
];

// A → Z
employees.sort((a, b) => a.name.localeCompare(b.name));
// → Alice, Bob, Charlie

// Z → A（反過來比）
employees.sort((a, b) => b.name.localeCompare(a.name));
// → Charlie, Bob, Alice
```

## localeCompare 的優勢

### 1. 不區分大小寫

```js
'alice'.localeCompare('Bob');
// 用 localeCompare → alice 排在 Bob 前面（正確）

'alice' > 'Bob'
// 用 > 比較 → false（錯誤，因為小寫 a 的 ASCII 大於大寫 B）
```

### 2. 支援中文排序

```js
['張三', '李四', '王五'].sort((a, b) => a.localeCompare(b, 'zh-TW'));
// 按筆畫或注音排序（取決於 locale）
```

### 3. 可自訂選項

```js
// 忽略大小寫
'a'.localeCompare('A', undefined, { sensitivity: 'base' });
// → 0（視為相同）

// 數字自然排序
['file10', 'file2', 'file1'].sort((a, b) =>
  a.localeCompare(b, undefined, { numeric: true })
);
// → ['file1', 'file2', 'file10']（不是 file1, file10, file2）
```

## 在 Vue computed 中的完整用法

```js
const sorted = computed(() => {
  return employees.value.slice().sort((a, b) => {
    if (sortBy.value === 'name') return a.name.localeCompare(b.name);
    if (sortBy.value === 'salary-desc') return b.salary - a.salary;
    return a.salary - b.salary; // salary-asc
  });
});
```

> **口訣：字串排序用 `localeCompare`，數字排序用 `a - b`。**
