# Array.reduce — 把陣列「收斂」成一個值

> 分類：JS 陣列操作 | 來源：2.2 Computed vs Methods 練習

## 基本語法

```js
array.reduce((累加器, 目前元素) => 回傳新的累加器, 初始值)
//            ^^^^    ^^^^^^^^                    ^^^^^^
//         accumulator  current                initialValue
```

每一輪迭代，`累加器` 會接收上一輪的回傳值，最終回傳最後一輪的結果。

## 最常見用法：加總

```js
const numbers = [10, 20, 30, 40];

const total = numbers.reduce((sum, n) => sum + n, 0);
// 第 1 輪：sum=0,  n=10 → 回傳 10
// 第 2 輪：sum=10, n=20 → 回傳 30
// 第 3 輪：sum=30, n=30 → 回傳 60
// 第 4 輪：sum=60, n=40 → 回傳 100
// → total = 100
```

## 物件陣列加總（要取屬性）

```js
const employees = [
  { name: 'Alice', salary: 85000 },
  { name: 'Bob', salary: 62000 },
  { name: 'Charlie', salary: 92000 },
];

// ❌ 錯誤：e 是物件，不能直接 + 
employees.reduce((sum, e) => sum + e, 0);
// 結果：'0[object Object][object Object]...'

// ✅ 正確：取 e.salary
employees.reduce((sum, e) => sum + e.salary, 0);
// → 239000
```

> **口訣：reduce 物件陣列，記得取屬性。**

## 搭配平均值

```js
const avg = employees.reduce((sum, e) => sum + e.salary, 0) / employees.length;
// → 79666.666...

// 取整數
Math.round(avg); // → 79667
```

**注意 length 為 0 的情況**（除以 0 會得到 `Infinity`）：

```js
const list = [];
const avg = list.length === 0
  ? 0
  : Math.round(list.reduce((sum, e) => sum + e.salary, 0) / list.length);
```

## 找最大值 / 最小值

不需要排序（O(n log n)），用 reduce 一輪就找到（O(n)）：

```js
// 找薪資最高的員工
const topEarner = employees.reduce((top, e) => 
  e.salary > top.salary ? e : top
);
// → { name: 'Charlie', salary: 92000 }

// 只要名字
topEarner.name; // → 'Charlie'
```

**注意：不傳初始值時，reduce 會用陣列第一個元素當初始值。** 如果陣列可能為空，要先檢查：

```js
// 安全寫法
const topName = employees.length === 0
  ? '-'
  : employees.reduce((top, e) => e.salary > top.salary ? e : top).name;
```

## 找最小值

```js
const lowest = employees.reduce((min, e) => 
  e.salary < min.salary ? e : min
);
// → { name: 'Bob', salary: 62000 }
```

## 計數（分組統計）

```js
const employees = [
  { name: 'Alice', dept: 'engineering' },
  { name: 'Bob', dept: 'marketing' },
  { name: 'Charlie', dept: 'engineering' },
  { name: 'Diana', dept: 'design' },
];

const countByDept = employees.reduce((acc, e) => {
  acc[e.dept] = (acc[e.dept] || 0) + 1;
  return acc;
}, {});
// → { engineering: 2, marketing: 1, design: 1 }
```

## 攤平陣列

```js
const nested = [[1, 2], [3, 4], [5, 6]];

const flat = nested.reduce((acc, arr) => acc.concat(arr), []);
// → [1, 2, 3, 4, 5, 6]

// 現代寫法更簡單：
nested.flat(); // → [1, 2, 3, 4, 5, 6]
```

## reduce vs 其他方法的選擇

| 目的 | 最佳選擇 | 原因 |
|------|---------|------|
| 加總 / 平均 | `reduce` | 收斂成一個數字 |
| 找最大 / 最小 | `reduce` | O(n)，比 sort 快 |
| 分組計數 | `reduce` | 收斂成一個物件 |
| 篩選 | `filter` | 語意更清楚 |
| 轉換每個元素 | `map` | 語意更清楚 |
| 找第一個符合的 | `find` | 語意更清楚 |

> **口訣：要把陣列「壓成」一個值（數字、物件、字串），就用 reduce。**

## 在 Vue computed 中的實際應用

```js
// 平均薪資
const averageSalary = computed(() => {
  const list = displayedEmployees.value;
  if (list.length === 0) return 0;
  return Math.round(
    list.reduce((sum, e) => sum + e.salary, 0) / list.length
  );
});

// 最高薪員工
const topEarner = computed(() => {
  const list = displayedEmployees.value;
  if (!list.length) return '-';
  return list.reduce((top, e) => e.salary > top.salary ? e : top).name;
});
```
