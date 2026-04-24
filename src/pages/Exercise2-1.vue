<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-deep-purple text-white">
      <q-toolbar>
        <q-toolbar-title>2.1 練習：Props 與 Emit — 書籍管理</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <q-page padding>

        <!-- ========================================== -->
        <!-- 示範區：使用 BookChip 子元件                 -->
        <!-- ========================================== -->
        <h5 class="q-mb-sm">書籍列表（使用子元件）</h5>
        <p class="text-caption q-mb-md">點擊切換狀態 | 點 x 刪除</p>
        <div class="q-gutter-sm">
          <BookChip
            v-for="book in books"
            :key="book.id"
            :title="book.title"
            :status="book.status"
            @cycle="cycleStatus(book)"
            @delete="deleteBook(book.id)"
          />
        </div>

        <p v-if="books.length === 0" class="q-mt-md text-grey">
          所有書籍已刪除，點下方按鈕重置。
        </p>

        <q-separator class="q-my-lg" />

        <!-- ========================================== -->
        <!-- 新增書籍                                    -->
        <!-- ========================================== -->
        <h5 class="q-mb-sm">新增書籍</h5>
        <div class="row q-gutter-sm items-end">
          <q-input
            v-model="newTitle"
            label="書名"
            outlined
            dense
            class="col-4"
            @keyup.enter="addBook"
          />
          <q-select
            v-model="newStatus"
            :options="statusOptions"
            label="狀態"
            outlined
            dense
            emit-value
            map-options
            class="col-2"
          />
          <q-btn label="新增" color="deep-purple" @click="addBook" />
          <q-btn label="重置" color="grey" flat @click="resetBooks" />
        </div>

        <q-separator class="q-my-lg" />

        <!-- ========================================== -->
        <!-- 摘要（即時反映資料變化）                     -->
        <!-- ========================================== -->
        <h5 class="q-mb-sm">即時摘要</h5>
        <div class="q-pa-md bg-grey-2 rounded-borders">
          <p>總計：{{ books.length }} 本</p>
          <p>想讀：{{ countByStatus('want') }} 本</p>
          <p>在讀：{{ countByStatus('reading') }} 本</p>
          <p>已讀：{{ countByStatus('done') }} 本</p>
        </div>

      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue';
import BookChip from '../components/BookChip.vue';

// ---- 資料 ----
const initialBooks = [
  { id: 1, title: 'Vue.js 設計與實現', author: '霍春陽', status: 'reading' },
  { id: 2, title: 'JavaScript 大全', author: 'David Flanagan', status: 'done' },
  { id: 3, title: '重構', author: 'Martin Fowler', status: 'want' },
  { id: 4, title: '深入淺出設計模式', author: 'Eric Freeman', status: 'want' },
  { id: 5, title: 'Clean Code', author: 'Robert C. Martin', status: 'done' },
  { id: 6, title: '你不知道的 JavaScript', author: 'Kyle Simpson', status: 'reading' },
];

const books = ref([...initialBooks]);
let nextId = 7;

const newTitle = ref('');
const newStatus = ref('want');
const statusOptions = [
  { label: '想讀', value: 'want' },
  { label: '在讀', value: 'reading' },
  { label: '已讀', value: 'done' },
];

// ---- 方法 ----
const statusCycle = ['want', 'reading', 'done'];

function cycleStatus(book) {
  const i = statusCycle.indexOf(book.status);
  book.status = statusCycle[(i + 1) % statusCycle.length];
}

function deleteBook(id) {
  books.value = books.value.filter(b => b.id !== id);
}

function addBook() {
  if (!newTitle.value.trim()) return;
  books.value.push({
    id: nextId++,
    title: newTitle.value.trim(),
    author: '',
    status: newStatus.value,
  });
  newTitle.value = '';
}

function resetBooks() {
  books.value = initialBooks.map(b => ({ ...b }));
  nextId = 7;
}

function countByStatus(status) {
  return books.value.filter(b => b.status === status).length;
}
</script>
