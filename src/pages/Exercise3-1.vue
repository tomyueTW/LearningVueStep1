<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-indigo text-white">
      <q-toolbar>
        <q-toolbar-title>3.1 Quasar 核心組件 — Q-Table & Scoped Slots</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <q-page padding>

        <!-- ========================================== -->
        <!-- 重點：q-table + Scoped Slots                -->
        <!-- ========================================== -->
        <p class="text-caption q-mb-md">
          重點看 <code>#body-cell-status</code> 與 <code>#body-cell-tags</code> 兩個作用域插槽：
          它們接到 <code>props</code>（含 <code>props.row</code>），讓我們把整欄自訂成 q-chip。
        </p>

        <q-table
          :rows="employees"
          :columns="columns"
          row-key="id"
          :filter="filter"
          flat
          bordered
          :pagination="{ rowsPerPage: 5 }"
          @row-click="onRowClick"
        >
          <!-- 自訂 toolbar：搜尋框 -->
          <template #top-right>
            <q-input
              v-model="filter"
              dense
              outlined
              debounce="300"
              placeholder="搜尋..."
            >
              <template #append>
                <q-icon name="search" />
              </template>
            </q-input>
          </template>

          <!-- Scoped Slot 1：狀態欄 → 彩色 q-chip -->
          <template #body-cell-status="props">
            <q-td :props="props">
              <q-chip
                :color="props.row.active ? 'green' : 'grey'"
                text-color="white"
                size="sm"
              >
                {{ props.row.active ? '在職' : '離職' }}
              </q-chip>
            </q-td>
          </template>

          <!-- Scoped Slot 2：標籤欄 → q-chip 列表 -->
          <template #body-cell-tags="props">
            <q-td :props="props">
              <q-chip
                v-for="tag in props.row.tags"
                :key="tag.id"
                :color="tag.color"
                text-color="white"
                size="sm"
                icon="label"
              >
                {{ tag.label }}
              </q-chip>
            </q-td>
          </template>

          <!-- Scoped Slot 3：薪資欄 → 格式化 -->
          <template #body-cell-salary="props">
            <q-td :props="props" class="text-right">
              {{ formatMoney(props.row.salary) }}
            </q-td>
          </template>
        </q-table>

        <q-separator class="q-my-lg" />

        <!-- 點擊列的回饋 -->
        <div class="q-pa-md bg-grey-2 rounded-borders">
          <p v-if="selectedRow">
            最後點擊：<strong>{{ selectedRow.name }}</strong>（{{ selectedRow.dept }}）
          </p>
          <p v-else class="text-grey">點一列看看 @row-click 的效果</p>
        </div>

      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue';

// ---- q-table 的欄位定義 ----
// name：對應 slot 名稱（#body-cell-{name}）與排序鍵
// field：從 row 取值的欄位（或函式）
// align / sortable：對齊與是否可排序
const columns = [
  { name: 'name', label: '姓名', field: 'name', align: 'left', sortable: true },
  { name: 'dept', label: '部門', field: 'dept', align: 'left', sortable: true },
  { name: 'status', label: '狀態', field: 'active', align: 'center' },
  { name: 'salary', label: '薪資', field: 'salary', align: 'right', sortable: true },
  { name: 'tags', label: '標籤', field: 'tags', align: 'left' },
];

const employees = ref([
  { id: 1, name: 'Alice', dept: 'Engineering', active: true, salary: 85000,
    tags: [{ id: 1, label: 'Vue', color: 'green' }, { id: 2, label: 'TS', color: 'blue' }] },
  { id: 2, name: 'Bob', dept: 'Marketing', active: false, salary: 62000,
    tags: [{ id: 3, label: 'SEO', color: 'orange' }] },
  { id: 3, name: 'Charlie', dept: 'Engineering', active: true, salary: 92000,
    tags: [{ id: 4, label: 'Go', color: 'cyan' }, { id: 5, label: 'K8s', color: 'indigo' }] },
  { id: 4, name: 'Diana', dept: 'Design', active: true, salary: 78000,
    tags: [{ id: 6, label: 'Figma', color: 'purple' }] },
  { id: 5, name: 'Eve', dept: 'Marketing', active: true, salary: 55000,
    tags: [{ id: 7, label: 'Ads', color: 'red' }] },
  { id: 6, name: 'Frank', dept: 'Engineering', active: false, salary: 105000,
    tags: [{ id: 8, label: 'Rust', color: 'deep-orange' }, { id: 9, label: 'WASM', color: 'teal' }] },
]);

const filter = ref('');
const selectedRow = ref(null);

function onRowClick(evt, row) {
  selectedRow.value = row;
}

function formatMoney(n) {
  return `$${n.toLocaleString('en-US')}`;
}
</script>
