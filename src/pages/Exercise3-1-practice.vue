<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-deep-purple text-white">
      <q-toolbar>
        <q-toolbar-title>3.1 練習題：書籍管理表格</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <q-page padding>

        <!-- ========================================== -->
        <!-- 題目：用 q-table + Scoped Slots 呈現書籍清單  -->
        <!-- ========================================== -->
        <q-table
          :rows="books"
          :columns="columns"
          row-key="id"
          :filter="filter"
          flat
          bordered
          :pagination="{ rowsPerPage: 5 }"
        >
          <!-- 搜尋框（已給）-->
          <template #top-right>
            <q-input v-model="filter" dense outlined debounce="300" placeholder="搜尋書名...">
              <template #append>
                <q-icon name="search" />
              </template>
            </q-input>
          </template>

          <!-- ============================================ -->
          <!-- TODO 1：自訂「狀態」欄 (#body-cell-status)      -->
          <!--   status 有三種：'reading' / 'done' / 'want'   -->
          <!--   分別顯示不同顏色與文字的 q-chip：             -->
          <!--     reading → 藍色「閱讀中」                    -->
          <!--     done    → 綠色「已讀完」                    -->
          <!--     want    → 灰色「想讀」                      -->
          <!--   提示：可在 script 寫一個 statusMeta 物件對照表  -->
          <!-- ============================================ -->
          
          <template #body-cell-status="props">
            <q-td :props="props">
              <q-chip
                :color="statusMeta[props.row.status].color"
                text-color="white"
                size="sm"
              >
                {{ statusMeta[props.row.status].label }}
              </q-chip>
            </q-td>
          </template>


          <!-- ============================================ -->
          <!-- TODO 2：自訂「標籤」欄 (#body-cell-tags)        -->
          <!--   用 v-for 把 row.tags 渲染成一排 q-chip       -->
          <!--   每個 chip 用 tag.color 上色、白色文字、size sm -->
          <!-- ============================================ -->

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


          <!-- ============================================ -->
          <!-- TODO 3：自訂「評分」欄 (#body-cell-rating)      -->
          <!--   把 row.rating (0~5) 用星星呈現               -->
          <!--   提示：可用 q-rating，或用 q-icon name="star"  -->
          <!--   readonly，size sm                            -->
          <!-- ============================================ -->

          <template #body-cell-rating="props">
            <q-td :props="props">
              <q-rating
                :model-value="props.row.rating"
                :max="5"
                readonly
                size="sm"
                color="amber"
              />
            </q-td>
          </template>


        </q-table>

        <q-separator class="q-my-lg" />

        <!-- ============================================ -->
        <!-- TODO 4：統計摘要                               -->
        <!--   顯示：總書數、已讀完數量（用 computed）         -->
        <!-- ============================================ -->
        <div class="q-pa-md bg-grey-2 rounded-borders">
          <p>總書數：{{ books.length }}</p>
          <!-- TODO：把下面的 0 換成 computed -->
          <p>已讀完：{{ doneCount }} 本</p>
        </div>

      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed } from 'vue';

// ---- q-table 欄位定義 ----
const columns = [
  { name: 'title', label: '書名', field: 'title', align: 'left', sortable: true },
  { name: 'author', label: '作者', field: 'author', align: 'left', sortable: true },
  { name: 'status', label: '狀態', field: 'status', align: 'center' },
  { name: 'rating', label: '評分', field: 'rating', align: 'center', sortable: true },
  { name: 'tags', label: '標籤', field: 'tags', align: 'left' },
];

const books = ref([
  { id: 1, title: '深入淺出 Vue 3', author: '尤雨溪', status: 'reading', rating: 5,
    tags: [{ id: 1, label: 'Vue', color: 'green' }, { id: 2, label: '前端', color: 'blue' }] },
  { id: 2, title: 'JavaScript 大全', author: 'David', status: 'done', rating: 4,
    tags: [{ id: 3, label: 'JS', color: 'amber' }] },
  { id: 3, title: 'CSS 設計實戰', author: 'Lea', status: 'want', rating: 0,
    tags: [{ id: 4, label: 'CSS', color: 'purple' }, { id: 5, label: '設計', color: 'pink' }] },
  { id: 4, title: 'TypeScript 入門', author: 'Anders', status: 'reading', rating: 4,
    tags: [{ id: 6, label: 'TS', color: 'blue' }] },
  { id: 5, title: '重構', author: 'Martin', status: 'done', rating: 5,
    tags: [{ id: 7, label: '架構', color: 'indigo' }] },
  { id: 6, title: 'Clean Code', author: 'Robert', status: 'done', rating: 5,
    tags: [{ id: 8, label: '架構', color: 'indigo' }, { id: 9, label: '實踐', color: 'teal' }] },
]);

const filter = ref('');

// TODO 1 提示：狀態對照表（自由使用）
const statusMeta = {
  reading: { label: '閱讀中', color: 'blue' },
  done:    { label: '已讀完', color: 'green' },
  want:    { label: '想讀',   color: 'grey' },
};

// ============================================================
// TODO 4：建立 computed — doneCount
// 計算 status === 'done' 的書籍數量
// ============================================================
const doneCount = computed(() => {
  // 把這行換成正確的實作
  return books.value.filter(e => e.status === 'done').length
});
</script>
