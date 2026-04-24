<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-indigo text-white">
      <q-toolbar>
        <q-toolbar-title>2.1 練習題：任務管理器</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <q-page padding>

        <h5 class="q-mb-sm">任務列表</h5>

        <!-- TODO 5：用 v-for 渲染 TaskCard 子元件 -->
        <!-- 傳入 :title, :priority, :done 三個 props -->
        <!-- 監聽 @toggle 和 @delete 事件 -->
        <div class="q-gutter-sm">

        </div>

        <!-- TODO 6：當 tasks 為空時顯示提示 -->


        <q-separator class="q-my-lg" />

        <!-- 新增任務（這段已完成，不用改） -->
        <h5 class="q-mb-sm">新增任務</h5>
        <div class="row q-gutter-sm items-end">
          <q-input
            v-model="newTitle"
            label="任務名稱"
            outlined
            dense
            class="col-4"
            @keyup.enter="addTask"
          />
          <q-select
            v-model="newPriority"
            :options="priorityOptions"
            label="優先級"
            outlined
            dense
            emit-value
            map-options
            class="col-2"
          />
          <q-btn label="新增" color="indigo" @click="addTask" />
        </div>

        <q-separator class="q-my-lg" />

        <!-- TODO 7：寫一個摘要區塊 -->
        <!-- 顯示：總任務數、已完成數、未完成數 -->
        <!-- 提示：用 computed 或直接在 template 中算 -->

      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue';
// TODO 8：import TaskCard 子元件


// ---- 資料 ----
const tasks = ref([
  { id: 1, title: '學習 Vue 3 Composition API', priority: 'high', done: false },
  { id: 2, title: '閱讀 Quasar 文件', priority: 'medium', done: false },
  { id: 3, title: '完成 1.2 練習題', priority: 'high', done: true },
  { id: 4, title: '設定 ESLint', priority: 'low', done: false },
  { id: 5, title: '複習 ES6 語法', priority: 'medium', done: true },
]);

let nextId = 6;
const newTitle = ref('');
const newPriority = ref('medium');
const priorityOptions = [
  { label: '高', value: 'high' },
  { label: '中', value: 'medium' },
  { label: '低', value: 'low' },
];

// TODO 9：完成以下三個函式

function toggleTask(id) {
  // 找到對應的 task，把 done 反轉
}

function deleteTask(id) {
  // 從 tasks 中移除該 task
}

function addTask() {
  // 新增一筆 task 到 tasks，然後清空 newTitle
}
</script>
