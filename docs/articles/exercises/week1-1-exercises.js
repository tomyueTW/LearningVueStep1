/**
 * 1.1 JS 表達式強化 (ES6+) — 練習題
 *
 * 使用方式：在終端機執行 node docs/articles/exercises/week1-1-exercises.js
 * 每一題把 TODO 替換成你的答案，然後執行看結果。
 */

// ============================================================
// 測試資料（不要修改）
// ============================================================

const employees = [
  { id: 1, name: 'Alice', department: 'engineering', salary: 85000, active: true },
  { id: 2, name: 'Bob', department: 'marketing', salary: 62000, active: false },
  { id: 3, name: 'Charlie', department: 'engineering', salary: 92000, active: true },
  { id: 4, name: 'Diana', department: 'design', salary: 78000, active: true },
  { id: 5, name: 'Eve', department: 'marketing', salary: 55000, active: true },
  { id: 6, name: 'Frank', department: 'engineering', salary: 105000, active: false },
];

let score = 0;
let total = 0;

function check(title, actual, expected) {
  total++;
  const pass = JSON.stringify(actual) === JSON.stringify(expected);
  if (pass) {
    score++;
    console.log(`  ✅ ${title}`);
  } else {
    console.log(`  ❌ ${title}`);
    console.log(`     你的答案: ${JSON.stringify(actual)}`);
    console.log(`     正確答案: ${JSON.stringify(expected)}`);
  }
}

// ============================================================
// 第一部分：Template Literals（模板字串）
// ============================================================
console.log('\n📝 第一部分：Template Literals\n');

// 題目 1：用 template literal 組合出員工簡介
// 期望輸出: "Alice 任職於 engineering，薪資 85000"
const emp = employees[0];
const intro = `${emp.name} 任職於 ${emp.department}，薪資 ${emp.salary}`; // 用 template literal 改寫

check('題目 1: 員工簡介', intro, 'Alice 任職於 engineering，薪資 85000');

// 題目 2：用 template literal 組合 URL
// 期望輸出: "/api/departments/engineering/employees/1"
const apiUrl = `/api/departments/${emp.department}/employees/${emp.id}`; // 用 template literal 組合

check('題目 2: API URL', apiUrl, '/api/departments/engineering/employees/1');

// 題目 3：用 template literal 嵌入表達式
// 期望輸出: "engineering 部門共有 3 人"
const dept = 'engineering';
const count = employees.filter(e => e.department === dept).length;
const summary = `engineering 部門共有 ${count} 人`; // 用 template literal 組合

check('題目 3: 部門摘要', summary, 'engineering 部門共有 3 人');

// ============================================================
// 第二部分：Ternary Operator（三元運算子）
// ============================================================
console.log('\n📝 第二部分：Ternary Operator\n');

// 題目 4：判斷員工狀態
// active 為 true 回傳 "在職"，否則回傳 "離職"
const status1 = employees[0].active ? '在職' : '離職'; // 用三元運算判斷 employees[0] 的狀態
const status2 = employees[1].active ? '在職' : '離職'; // 用三元運算判斷 employees[1] 的狀態

check('題目 4a: Alice 狀態', status1, '在職');
check('題目 4b: Bob 狀態', status2, '離職');

// 題目 5：薪資等級
// salary >= 90000 回傳 "senior"，否則回傳 "junior"
const level1 = employees[2].salary >= 90000 ? 'senior' : 'junior'; // 判斷 employees[2] (Charlie, 92000)
const level2 = employees[4].salary >= 90000 ? 'senior' : 'junior'; // 判斷 employees[4] (Eve, 55000)

check('題目 5a: Charlie 等級', level1, 'senior');
check('題目 5b: Eve 等級', level2, 'junior');

// 題目 6：組合 template literal + ternary
// 期望: "Alice (在職)" 或 "Bob (離職)"
const badge1 = `${employees[0].name} (${status1})`; // 用 template literal + 三元運算組合 employees[0]
const badge2 = `${employees[1].name} (${status2})`; // 用 template literal + 三元運算組合 employees[1]

check('題目 6a: Alice badge', badge1, 'Alice (在職)');
check('題目 6b: Bob badge', badge2, 'Bob (離職)');

// ============================================================
// 第三部分：Array Methods (filter, map, find)
// ============================================================
console.log('\n📝 第三部分：Array Methods\n');

// 題目 7：用 filter 篩選出所有「在職」的員工
const activeEmployees = employees.filter(employee => employee.active);

check('題目 7: 在職員工數量', activeEmployees.length, 4);

// 題目 8：用 map 取出所有員工的名字
const allNames = employees.map(employee => employee.name);

check('題目 8: 所有員工名字', allNames, ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank']);

// 題目 9：用 find 找到第一個 marketing 部門的員工
const firstMarketing = employees.find(item => item.department === 'marketing');

check('題目 9: 第一個 marketing 員工', firstMarketing.name, 'Bob');

// 題目 10：鏈式呼叫 — 取出 engineering 部門中「在職」員工的名字
const activeEngineers = employees.filter(employee => employee.department === 'engineering' && employee.active).map(item => item.name); // 先 filter 再 map

check('題目 10: 在職工程師名字', activeEngineers, ['Alice', 'Charlie']);

// 題目 11：用 filter + map 產生薪資報告
// 格式: ["Alice: $85,000", "Charlie: $92,000", ...]（只列在職員工）
// 提示：數字格式化可用 .toLocaleString()
const salaryReport = employees.filter(item => item.active).map(item => `${item.name}: $${item.salary.toLocaleString()}`);

check('題目 11: 薪資報告', salaryReport, [
  'Alice: $85,000',
  'Charlie: $92,000',
  'Diana: $78,000',
  'Eve: $55,000',
]);

// 題目 12：綜合題 — 找出薪資最高的在職員工名字
// 提示：可以用 filter + sort + 取第一個，或 filter + reduce
const topEarner = employees.filter(a => a.active).reduce((a , b) => a.salary > b.salary ? a : b).name;

check('題目 12: 薪資最高的在職員工', topEarner, 'Charlie');

// ============================================================
// 成績
// ============================================================
console.log('\n' + '='.repeat(50));
console.log(`📊 成績：${score}/${total} 題通過`);
if (score === total) {
  console.log('🎉 全部通過！你已掌握 ES6 基礎語法！');
} else {
  console.log('💪 繼續加油，把 TODO 改成正確的答案再試一次！');
}
console.log('='.repeat(50) + '\n');
