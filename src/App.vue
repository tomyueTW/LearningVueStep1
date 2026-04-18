<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-toolbar-title>1.2 Vue Template 指令 — 動態標籤列表</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <q-page padding>

        <!-- ========== 區塊 A：v-for + :key ========== -->
        <h5 class="q-mb-sm">標籤列表</h5>
        <div class="q-gutter-sm">
          <q-chip
            v-for="tag in tags"
            :key="tag.id"
            :color="statusColor(tag.status)"
            text-color="white"
          >
            {{ tag.name }}（{{ tag.status }}）
          </q-chip>
        </div>

        <!-- ========== 區塊 B：v-if / v-else ========== -->
        <q-separator class="q-my-md" />
        <p v-if="tags.length === 0">目前沒有任何標籤。</p>
        <p v-else>共 {{ tags.length }} 個標籤</p>

        <!-- ========== 區塊 C：@click 事件 ========== -->
        <q-separator class="q-my-md" />
        <h5 class="q-mb-sm">點擊切換狀態</h5>
        <div class="q-gutter-sm">
          <q-chip
            v-for="tag in tags"
            :key="'toggle-' + tag.id"
            :color="statusColor(tag.status)"
            text-color="white"
            clickable
            @click="toggleStatus(tag)"
          >
            {{ tag.name }}
          </q-chip>
        </div>
        <p class="q-mt-sm text-caption">點擊標籤可在 active / inactive / pending 之間切換</p>

        <!-- ========== 區塊 D：v-show vs v-if ========== -->
        <q-separator class="q-my-md" />
        <h5 class="q-mb-sm">v-show vs v-if 比較</h5>
        <q-btn label="切換顯示" color="primary" @click="showDemo = !showDemo" />
        <div class="q-mt-sm">
          <p v-if="showDemo" style="background: #e3f2fd; padding: 8px;">
            我是 v-if（DOM 會被移除/重建）
          </p>
          <p v-show="showDemo" style="background: #fff3e0; padding: 8px;">
            我是 v-show（DOM 永遠存在，只切換 display）
          </p>
        </div>

      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue';

// ---- 資料 ----
const tags = ref([
  { id: 1, name: 'Vue', status: 'active' },
  { id: 2, name: 'React', status: 'inactive' },
  { id: 3, name: 'Angular', status: 'pending' },
  { id: 4, name: 'Svelte', status: 'active' },
  { id: 5, name: 'Quasar', status: 'pending' },
]);

const showDemo = ref(true);

// ---- 方法 ----
const statusCycle = ['active', 'inactive', 'pending'];

function toggleStatus(tag) {
  const currentIndex = statusCycle.indexOf(tag.status);
  tag.status = statusCycle[(currentIndex + 1) % statusCycle.length];
}

function statusColor(status) {
  if (status === 'active') return 'green';
  if (status === 'inactive') return 'red';
  return 'orange';
}
</script>
