# Array.map — 把陣列每個元素「轉換」成新的形狀

> 分類：JS 陣列操作 | 來源：2.2 Computed vs Methods 練習

## 基本語法

```js
const newArray = array.map((目前元素, 索引) => 回傳新元素);
//                          ^^^^^^^^  ^^^^
//                          current   index（可省略）
```

- 回傳一個**全新的陣列**，不會改動原始陣列
- 新陣列的長度和原始陣列**一定相同**
- 每個元素都會經過轉換函式

## 最常見用法：取出屬性

```js
const employees = [
  { id: 1, name: 'Alice', salary: 85000 },
  { id: 2, name: 'Bob', salary: 62000 },
  { id: 3, name: 'Charlie', salary: 92000 },
];

// 取出所有名字
const names = employees.map(e => e.name);
// → ['Alice', 'Bob', 'Charlie']

// 取出所有 id
const ids = employees.map(e => e.id);
// → [1, 2, 3]
```

## 轉換格式

```js
// 薪資加上千分位格式
const labels = employees.map(e => `${e.name}: $${e.salary.toLocaleString()}`);
// → ['Alice: $85,000', 'Bob: $62,000', 'Charlie: $92,000']

// 轉換成下拉選單的 options 格式
const options = employees.map(e => ({
  label: e.name,
  value: e.id,
}));
// → [{ label: 'Alice', value: 1 }, { label: 'Bob', value: 2 }, ...]
```

## 複製物件陣列（淺拷貝）

這是 Vue 中最重要的用法之一——**避免共用參考**。

### 問題：直接賦值是共用參考

```js
const initialData = [
  { id: 1, name: 'Alice', salary: 85000 },
  { id: 2, name: 'Bob', salary: 62000 },
];

// ❌ 危險：a 和 initialData 指向同一個陣列，裡面的物件也是同一個
const a = initialData;
a[0].salary = 99999;
console.log(initialData[0].salary); // 99999 — 初始資料也被改了！

// ❌ 還是危險：slice 複製了陣列，但裡面的物件仍然是同一個參考
const b = initialData.slice();
b[0].salary = 99999;
console.log(initialData[0].salary); // 99999 — 還是被改了！

// ✅ 正確：map + 展開運算子，每個物件都是新的副本
const c = initialData.map(e => ({ ...e }));
c[0].salary = 99999;
console.log(initialData[0].salary); // 85000 — 初始資料安全！
```

### 圖解

```
直接賦值 / slice：
initialData ──→ [ obj1, obj2 ]
                   ↑      ↑
copied      ──→ [ obj1, obj2 ]   ← 物件是同一個，改一邊另一邊也變

map + spread：
initialData ──→ [ obj1,     obj2     ]
copied      ──→ [ {...obj1}, {...obj2} ]  ← 每個物件都是獨立的副本
```

## 在 Vue 中的實際應用

### 初始化資料（避免共用參考）

```js
const initialEmployees = [
  { id: 1, name: 'Alice', salary: 85000 },
  { id: 2, name: 'Bob', salary: 62000 },
];

// 用 map + spread 建立獨立副本
const employees = ref(initialEmployees.map(e => ({ ...e })));
```

### 重置資料

```js
function resetSalaries() {
  // 再次用 map + spread 建立全新的副本
  employees.value = initialEmployees.map(e => ({ ...e }));
}
```

### 在 computed 中轉換格式

```js
const salaryReport = computed(() => {
  return employees.value.map(e => ({
    name: e.name,
    formatted: `$${e.salary.toLocaleString()}`,
    level: e.salary >= 90000 ? 'senior' : 'junior',
  }));
});
```

## map vs forEach

| | `map` | `forEach` |
|---|---|---|
| 回傳值 | 新陣列 | `undefined` |
| 用途 | **轉換**每個元素 | 對每個元素**做動作** |
| 改原始陣列 | 不改 | 不改（但你可以在裡面改） |
| 適合場景 | 取屬性、轉格式、複製 | 修改現有物件、發 API |

```js
// map — 我要一個「新的」陣列
const names = employees.map(e => e.name);

// forEach — 我要「對每個人做事」，不需要回傳值
employees.value.forEach(e => {
  e.salary = Math.round(e.salary * 1.1);
});
```

> **口訣：要新陣列用 map，要做動作用 forEach。**

## map 與其他方法的搭配

```js
// filter + map：先篩選再轉換
const activeNames = employees
  .filter(e => e.active)       // 篩選在職的
  .map(e => e.name);           // 只取名字
// → ['Alice', 'Charlie']

// map + join：轉換後組成字串
const nameList = employees
  .map(e => e.name)
  .join(', ');
// → 'Alice, Bob, Charlie'

// map + reduce：轉換後加總
const totalSalary = employees
  .map(e => e.salary)
  .reduce((sum, s) => sum + s, 0);
// → 239000（但這個直接用 reduce 更簡潔）
```

## 注意事項

### map 裡的 spread `{ ...e }` 是淺拷貝

```js
const data = [
  { id: 1, name: 'Alice', tags: ['vue', 'react'] },
];

const copy = data.map(e => ({ ...e }));
copy[0].name = 'Bob';         // ✅ 不影響原始
copy[0].tags.push('angular'); // ❌ tags 是陣列（參考型別），原始也被改了

// 如果物件裡有巢狀陣列或物件，需要深拷貝：
const deepCopy = data.map(e => ({
  ...e,
  tags: [...e.tags],  // 陣列也要展開複製
}));
```

> **口訣：map + spread 複製物件，巢狀參考要額外處理。**
