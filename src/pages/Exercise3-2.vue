<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-teal text-white">
      <q-toolbar>
        <q-toolbar-title>3.2 CSS 混合模式 — BEM + Tailwind</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <q-page padding>

        <!-- 說明 -->
        <p class="text-caption q-mb-md">
          <strong>策略：</strong>
          <code>tw-*</code>（Tailwind）負責佈局與間距；
          BEM class（<code>.book-card__*</code>）負責有語意的元件結構與狀態樣式。
        </p>

        <!-- ============================================ -->
        <!-- 卡片網格：用 Tailwind 的 flex / gap 排版        -->
        <!-- tw-flex tw-flex-wrap tw-gap-4 = 彈性換行 + 間距 -->
        <!-- ============================================ -->
        <div class="tw-flex tw-flex-wrap tw-gap-4">

          <!-- 每張卡片：BEM block = .book-card -->
          <div
            v-for="book in books"
            :key="book.id"
            class="book-card tw-flex tw-flex-col tw-p-4"
            :class="`book-card--${book.status}`"
          >
            <!-- 標題列：Tailwind 排版 -->
            <div class="tw-flex tw-items-center tw-justify-between tw-mb-2">
              <h3 class="book-card__title tw-text-base tw-font-bold tw-m-0">
                {{ book.title }}
              </h3>
              <!-- BEM modifier 控制 badge 顏色 -->
              <span class="book-card__badge" :class="`book-card__badge--${book.status}`">
                {{ statusMeta[book.status].label }}
              </span>
            </div>

            <p class="book-card__author tw-text-sm tw-text-gray-500 tw-m-0 tw-mb-3">
              {{ book.author }}
            </p>

            <!-- 標籤列：Tailwind flex + gap -->
            <div class="tw-flex tw-flex-wrap tw-gap-1">
              <span
                v-for="tag in book.tags"
                :key="tag"
                class="book-card__tag tw-text-xs tw-px-2 tw-py-1"
              >
                {{ tag }}
              </span>
            </div>
          </div>

        </div>

      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue';

const statusMeta = {
  reading: { label: '閱讀中' },
  done: { label: '已讀完' },
  want: { label: '想讀' },
};

const books = ref([
  { id: 1, title: '深入淺出 Vue 3', author: '尤雨溪', status: 'reading', tags: ['Vue', '前端'] },
  { id: 2, title: 'Clean Code', author: 'Robert C. Martin', status: 'done', tags: ['架構', '實踐'] },
  { id: 3, title: 'CSS 設計實戰', author: 'Lea Verou', status: 'want', tags: ['CSS', '設計'] },
  { id: 4, title: '重構', author: 'Martin Fowler', status: 'done', tags: ['架構'] },
]);
</script>

<!-- ============================================================ -->
<!-- BEM 樣式：scoped 讓這些 class 只作用在本元件               -->
<!-- Block__Element--Modifier 的命名階層                        -->
<!-- ============================================================ -->
<style scoped lang="scss">
// Block
.book-card {
  width: 260px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: #fff;
  transition: box-shadow 0.2s, transform 0.2s;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
    transform: translateY(-2px);
  }

  // Modifier：依狀態變左側色條
  &--reading { border-left: 4px solid #2196f3; }
  &--done    { border-left: 4px solid #4caf50; }
  &--want    { border-left: 4px solid #9e9e9e; }
}

// Element
.book-card__title {
  color: #212121;
}

.book-card__badge {
  border-radius: 12px;
  padding: 2px 10px;
  font-size: 12px;
  color: #fff;

  // Element 上的 Modifier
  &--reading { background: #2196f3; }
  &--done    { background: #4caf50; }
  &--want    { background: #9e9e9e; }
}

.book-card__tag {
  background: #f0f0f0;
  border-radius: 4px;
  color: #555;
}
</style>
