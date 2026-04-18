# 1.1 JS 表達式強化 (ES6+)

> 週次：第一週 | 狀態：✅ 完成 (2026-04-16)

## 學習目標

看懂 `template` 裡的每一行邏輯，消除對「語法糖」的陌生感。

## 重點知識

### Template Literals (反引號)

- 使用反引號 `` ` `` 取代字串串接
- 支援多行字串與嵌入表達式 `${expression}`

```js
// 舊寫法
const msg = 'Hello, ' + name + '! You have ' + count + ' items.';

// ES6 寫法
const msg = `Hello, ${name}! You have ${count} items.`;
```

### Ternary Operator (三元運算)

- 簡化 `if/else` 為一行表達式
- Vue template 中大量使用

```js
// if/else
let label;
if (isActive) {
  label = '啟用';
} else {
  label = '停用';
}

// 三元運算
const label = isActive ? '啟用' : '停用';
```

### Array Methods (map, filter, find)

- `map`：轉換陣列每個元素，回傳新陣列
- `filter`：篩選符合條件的元素
- `find`：找到第一個符合條件的元素

```js
const items = [
  { id: 1, name: 'Apple', active: true },
  { id: 2, name: 'Banana', active: false },
  { id: 3, name: 'Cherry', active: true },
];

// map: 取出所有名稱
const names = items.map(item => item.name);

// filter: 只留啟用的
const activeItems = items.filter(item => item.active);

// find: 找到第一個啟用的
const firstActive = items.find(item => item.active);
```

## 練習作業

將舊有的 PHP 或 ExtJS 邏輯嘗試用簡短的 JS 一行式（One-liners）改寫。

- [ ] 練習 1：使用 template literal 改寫至少 3 個字串串接
- [ ] 練習 2：使用三元運算改寫至少 3 個 if/else
- [ ] 練習 3：使用 map/filter/find 改寫至少 3 個迴圈邏輯

## 自我檢核

- [ ] 能解釋 `const` vs `let` vs `var` 的差異
- [ ] 能正確使用 arrow function `=>`
- [ ] 能使用解構賦值 (destructuring)
- [ ] 能使用展開運算子 (spread operator `...`)
- [ ] 能閱讀並理解鏈式呼叫 (method chaining)

## 學習筆記

（完成學習後在此記錄心得與發現）
