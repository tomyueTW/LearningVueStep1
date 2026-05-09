<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-dark text-white">
      <q-toolbar>
        <q-toolbar-title>2.2 練習題：員工儀表板</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <q-page padding>

        <!-- ========================================== -->
        <!-- 篩選列                                     -->
        <!-- ========================================== -->
        <div class="row q-gutter-sm q-mb-md items-end">
          <q-input
            v-model="searchName"
            label="搜尋姓名"
            outlined
            dense
            clearable
            class="col-3"
          />
          <q-select
            v-model="filterDept"
            :options="deptOptions"
            label="部門"
            outlined
            dense
            emit-value
            map-options
            class="col-2"
          />
          <q-select
            v-model="sortBy"
            :options="sortOptions"
            label="排序"
            outlined
            dense
            emit-value
            map-options
            class="col-2"
          />
        </div>

        <!-- ========================================== -->
        <!-- 題目 1：用 computed 顯示篩選 + 排序後的列表   -->
        <!-- ========================================== -->
        <h5 class="q-mb-sm">員工列表</h5>
        <!-- TODO 1：用 v-for 遍歷 displayedEmployees（你要建立的 computed） -->
        <!-- 每個員工用 q-card 顯示：姓名、部門、薪資、狀態 badge -->
        <div class="q-gutter-sm">
          <q-card v-for="e in displayedEmployees" :key="'e-' + e.id">
            {{ e.name }}, {{ e.dept }}, {{ e.salary }}, {{ e.active }}
          </q-card>
        </div>

        <!-- TODO 2：列表為空時顯示提示 -->
        <p v-if="displayedEmployees.length === 0" class="text-grey">沒有符合條件的員工</p>


        <q-separator class="q-my-lg" />

        <!-- ========================================== -->
        <!-- 題目 2：用 computed 做統計摘要                -->
        <!-- ========================================== -->
        <h5 class="q-mb-sm">統計摘要（根據目前篩選結果）</h5>
        <!-- TODO 3：顯示以下統計資訊，全部用 computed -->
        <!-- - 目前顯示人數 / 總人數 -->
        <!-- - 平均薪資（取整數） -->
        <!-- - 最高薪資的員工姓名 -->
        <div class="q-pa-md bg-grey-2 rounded-borders">
          <p>目前顯示人數 {{ displayedEmployees.length }} / 總人數 {{ employees.length }}</p>
          <p>平均薪資（取整數）{{ averageSalary }}</p>
          <p>最高薪資的員工姓名 {{ topEarner }}</p>
        </div>

        <q-separator class="q-my-lg" />

        <!-- ========================================== -->
        <!-- 題目 3：用 method 處理事件                   -->
        <!-- ========================================== -->
        <h5 class="q-mb-sm">操作</h5>
        <div class="q-gutter-sm">
          <!-- TODO 4：加薪按鈕 — 點擊後將目前篩選結果中的所有人加薪 10% -->
          <!-- 用 method，因為這是一個「動作」 -->
          <q-btn label="加薪" color="deep-purple" @click="raiseAll" />
          <!-- TODO 5：重置按鈕 — 還原所有員工的薪資到初始值 -->
          <q-btn label="重置" color="grey" flat @click="resetSalaries" />  
        </div>

        <q-separator class="q-my-lg" />

        <!-- ========================================== -->
        <!-- 題目 4：用 watch 記錄搜尋歷程                 -->
        <!-- ========================================== -->
        <h5 class="q-mb-sm">搜尋歷程（watch）</h5>
        <!-- TODO 6：顯示 searchHistory 的內容 -->
        <div class="q-pa-md bg-blue-1 rounded-borders" style="max-height: 150px; overflow-y: auto;">
          <p v-if="searchHistory.length === 0"  class="text-grey">None</p>
          <p v-for="(log, i) in searchHistory" :key="i" class="q-mb-xs">{{ log }}</p>
        </div>

      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

// ---- 資料 ----
const initialEmployees = [
  { id: 1, name: 'Alice', dept: 'engineering', salary: 85000, active: true },
  { id: 2, name: 'Bob', dept: 'marketing', salary: 62000, active: false },
  { id: 3, name: 'Charlie', dept: 'engineering', salary: 92000, active: true },
  { id: 4, name: 'Diana', dept: 'design', salary: 78000, active: true },
  { id: 5, name: 'Eve', dept: 'marketing', salary: 55000, active: true },
  { id: 6, name: 'Frank', dept: 'engineering', salary: 105000, active: false },
  { id: 7, name: 'Grace', dept: 'design', salary: 88000, active: true },
  { id: 8, name: 'Hank', dept: 'marketing', salary: 71000, active: true },
];

const employees = ref(initialEmployees.map(e => ({ ...e })));

const searchName = ref('');
const filterDept = ref('all');
const sortBy = ref('name');
const searchHistory = ref([]);

const deptOptions = [
  { label: '全部', value: 'all' },
  { label: 'Engineering', value: 'engineering' },
  { label: 'Marketing', value: 'marketing' },
  { label: 'Design', value: 'design' },
];

const sortOptions = [
  { label: '姓名 A→Z', value: 'name' },
  { label: '薪資高→低', value: 'salary-desc' },
  { label: '薪資低→高', value: 'salary-asc' },
];

// ============================================================
// TODO 7：建立 computed — displayedEmployees
// 條件：
//   1. 如果 searchName 有值，用 name 做模糊搜尋（不分大小寫）
//   2. 如果 filterDept 不是 'all'，只顯示該部門
//   3. 根據 sortBy 排序：
//      'name'        → 按姓名字母排序
//      'salary-desc' → 薪資高到低
//      'salary-asc'  → 薪資低到高
// 提示：先 filter 再 sort，記得用 .slice() 複製陣列再 sort（避免改到原始資料）
// ============================================================
const displayedEmployees = computed(() => {
  let result = employees.value

  if (searchName.value) {
    const keyword = searchName.value.toLowerCase();
    result = result.filter(e => e.name.toLowerCase().includes(keyword));
  }

  if (filterDept.value != 'all') {
    result = result.filter(e => e.dept === filterDept.value)
  }

  result = result.slice().sort((a, b) => {
    if (sortBy.value === 'name') return a.name.localeCompare(b.name);
    if (sortBy.value === 'salary-desc') return b.salary - a.salary;
    return a.salary - b.salary
  })

  return result;
})
  // - 為什麼要 .slice()？ — sort() 會直接修改原陣列。
  // 如果不先複製，就會改到 employees.value 的資料，破壞原始順序
  // - localeCompare — 字串比較用的方法，
  // 回傳 -1/0/1，剛好是 sort 需要的格式
  // - 整段是 computed — 
  // 因為它是「根據 searchName、filterDept、sortBy 算出來的值」，
  // 任何一個依賴變了都會自動重算

// ============================================================
// TODO 8：建立 computed — averageSalary
// 計算 displayedEmployees 的平均薪資（取整數）
// 提示：用 reduce 加總後除以 length，注意 length 為 0 的情況
// ============================================================
const averageSalary = computed(() => {
  let list = displayedEmployees.value;
  if (list.length === 0) return 0;
  const total = list.reduce((sum, e) => sum + e.salary, 0);
  return Math.round(total / list.length);
})

// ============================================================
// TODO 9：建立 computed — topEarner
// 找出 displayedEmployees 中薪資最高的員工姓名
// 如果列表為空回傳 '-'
// ============================================================
const topEarner = computed(() => {
  const list = displayedEmployees.value;
  if (!list.length) return '-';
  return list.reduce((top, e) => e.salary > top.salary ? e : top).name;
});

// ============================================================
// TODO 10：建立 method — raiseAll
// 將 displayedEmployees 中的所有員工加薪 10%
// 注意：要改的是 employees（原始資料），不是 computed 的結果
// 提示：用 displayedEmployees.value 取得目前篩選結果的 id，
//       再去 employees.value 中找到對應的人修改 salary
// ============================================================
// 題目要求是「將目前篩選結果中的所有人加薪」——
// 如果你篩選了 Engineering 部門，只有 Engineering 的人該加薪，其他部門不動。
function raiseAll() {
  const ids = displayedEmployees.value.map(e => e.id);

  employees.value.forEach(e => {
    if (ids.includes(e.id)) {
      e.salary = Math.round(e.salary * 1.1);
    }
  });
}

// ============================================================
// TODO 11：建立 method — resetSalaries
// 把所有員工的薪資還原到 initialEmployees 的初始值
// ============================================================
function resetSalaries() {
  employees.value.forEach(e => {
    const initial = initialEmployees.find(i => i.id === e.id);
    e.salary = initial.salary;
  });
}

// ============================================================
// TODO 12：建立 watch — 監聽 searchName
// 當 searchName 變化時，把記錄加入 searchHistory
// 格式："搜尋 'xxx' → 找到 N 筆"
// 提示：用 searchHistory.value.unshift(...) 讓最新的在最上面
// ============================================================
watch(searchName, (newVal, oldVal) => {
  searchHistory.value.unshift(
    `搜尋 "${newVal ?? ''}" → 找到 ${displayedEmployees.value.length} 筆`
  )
})

</script>
