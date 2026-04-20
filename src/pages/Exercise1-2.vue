<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-teal text-white">
      <q-toolbar>
        <q-toolbar-title>1.2 練習：書籍管理清單</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <q-page padding>

        <!-- ========================================== -->
        <!-- 題目 1：用 v-for 渲染書籍清單                -->
        <!-- 用 q-card 顯示每本書，記得加上 :key          -->
        <!-- ========================================== -->
        <h5 class="q-mb-sm">書籍清單</h5>
        <div class="q-gutter-md">
          <!-- TODO: 用 v-for 遍歷 books，每本書用一張 q-card 顯示 -->
          <!-- 每張卡片要顯示：書名、作者、狀態 -->
          <!-- 提示：<q-card v-for="???" :key="???"> -->
          <q-card
            v-for="book in books"
            :key="book.id"
          >
            {{ book.title }} {{ book.author }} {{ book.status }}
          </q-card>
        </div>

        <q-separator class="q-my-lg" />

        <!-- ========================================== -->
        <!-- 題目 2：用 v-if / v-else-if / v-else        -->
        <!-- 根據 filterStatus 顯示不同的提示訊息        -->
        <!-- ========================================== -->
        <h5 class="q-mb-sm">篩選狀態</h5>
        <div class="q-gutter-sm q-mb-md">
          <q-btn label="全部" color="grey" @click="filterStatus = 'all'" />
          <q-btn label="想讀" color="blue" @click="filterStatus = 'want'" />
          <q-btn label="在讀" color="orange" @click="filterStatus = 'reading'" />
          <q-btn label="已讀" color="green" @click="filterStatus = 'done'" />
        </div>

        <!-- TODO: 用 v-if / v-else-if / v-else 顯示目前的篩選提示 -->
        <!-- filterStatus === 'all'     → "顯示全部書籍" -->
        <!-- filterStatus === 'want'    → "只顯示想讀的書" -->
        <!-- filterStatus === 'reading' → "只顯示在讀的書" -->
        <!-- 其餘                        → "只顯示已讀的書" -->

        <p v-if="filterStatus === 'all'">顯示全部書籍</p>
        <p v-else-if="filterStatus === 'want'">只顯示想讀的書</p>
        <p v-else-if="filterStatus === 'reading'">只顯示在讀的書</p>
        <p v-else>只顯示已讀的書</p>
        <q-separator class="q-my-lg" />
        
        <!-- ========================================== -->
        <!-- 題目 3：用 v-for + v-if 組合（篩選後的列表）  -->
        <!-- 顯示 filteredBooks 的結果                    -->
        <!-- ========================================== -->
        <h5 class="q-mb-sm">篩選結果</h5>
        <div class="q-gutter-sm">
          <!-- TODO: 用 v-for 遍歷 filteredBooks -->
          <!-- 用 q-chip 顯示書名，:color 根據 status 動態設定 -->
          <!-- 提示：用 :color="statusColor(book.status)" -->
          <q-chip
            v-for="book in filteredBooks"
            :key="book.id"
            :color="statusColor(book.status)"
          >
            {{ book.title }}
          </q-chip>
        </div>

        <!-- TODO: 當 filteredBooks 長度為 0 時，用 v-if 顯示 "沒有符合條件的書籍" -->
        <p v-if="filteredBooks.length === 0">沒有符合條件的書籍</p>


        <q-separator class="q-my-lg" />

        <!-- ========================================== -->
        <!-- 題目 4：用 @click 實作狀態切換               -->
        <!-- 點擊書名的 q-chip 切換閱讀狀態               -->
        <!-- ========================================== -->
        <h5 class="q-mb-sm">點擊切換閱讀狀態</h5>
        <div class="q-gutter-sm">
          <!-- TODO: 用 v-for 遍歷 books -->
          <!-- q-chip 加上 clickable 屬性 -->
          <!-- @click 呼叫 cycleStatus(book) -->
          <!-- 顯示格式："書名 (狀態)" -->
          <q-chip
            v-for="book in books"
            :key="'cycle-' + book.id"
            :color="statusColor(book.status)"
            text-color="white"
            clickable
            @click="cycleStatus(book)"
          > 
            {{ book.title }} {{ book.status }}
          </q-chip>
        </div>

        <q-separator class="q-my-lg" />

        <!-- ========================================== -->
        <!-- 題目 5：v-show 控制摘要面板                  -->
        <!-- ========================================== -->
        <q-btn
          :label="showSummary ? '隱藏摘要' : '顯示摘要'"
          color="primary"
          @click="showSummary = !showSummary"
        />
        <!-- TODO: 用 v-show 控制這個 div 的顯示 -->
        <div v-show="showSummary" class="q-mt-sm q-pa-md bg-grey-2 rounded-borders">
          <p>想讀：{{ countByStatus('want') }} 本</p>
          <p>在讀：{{ countByStatus('reading') }} 本</p>
          <p>已讀：{{ countByStatus('done') }} 本</p>
        </div>

      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed } from 'vue';

// ---- 資料 ----
const books = ref([
  { id: 1, title: 'Vue.js 設計與實現', author: '霍春陽', status: 'reading' },
  { id: 2, title: 'JavaScript 大全', author: 'David Flanagan', status: 'done' },
  { id: 3, title: '重構', author: 'Martin Fowler', status: 'want' },
  { id: 4, title: '深入淺出設計模式', author: 'Eric Freeman', status: 'want' },
  { id: 5, title: 'Clean Code', author: 'Robert C. Martin', status: 'done' },
  { id: 6, title: '你不知道的 JavaScript', author: 'Kyle Simpson', status: 'reading' },
]);

const filterStatus = ref('all');
const showSummary = ref(true);

// ---- TODO: 完成以下三個函式 ----

// filteredBooks：一個 computed，根據 filterStatus 篩選 books
// 當 filterStatus 為 'all' 時回傳全部，否則只回傳 status 符合的
const filteredBooks = computed(() => {
  // TODO: 完成這個 computed
  if (filterStatus.value === 'all') return books.value;
  return books.value.filter(a => a.status === filterStatus.value);
});

// statusColor：根據 status 回傳顏色
// 'want' → 'blue', 'reading' → 'orange', 'done' → 'green'
function statusColor(status) {
  // TODO: 完成這個函式
  if (status === 'want') return 'blue';
  if (status === 'reading') return 'orange';
  if (status === 'done') return 'green';
}

// cycleStatus：切換書籍的閱讀狀態 want → reading → done → want
const statusCycle = ['want', 'reading', 'done'];
function cycleStatus(book) {
  // TODO: 完成這個函式
  const currentIndex = statusCycle.indexOf(book.status);
  book.status = statusCycle[(currentIndex + 1) % statusCycle.length];
}

// countByStatus：計算某個狀態的書籍數量
function countByStatus(status) {
  // TODO: 完成這個函式
  return books.value.filter(a => a.status === status).length;
}
</script>
