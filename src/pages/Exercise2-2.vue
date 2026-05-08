<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-brown text-white">
      <q-toolbar>
        <q-toolbar-title>2.2 Computed vs Methods — 效能比較</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <q-page padding>

        <!-- ========================================== -->
        <!-- 搜尋框                                     -->
        <!-- ========================================== -->
        <q-input
          v-model="searchText"
          label="搜尋產品名稱..."
          outlined
          dense
          clearable
          class="q-mb-md"
          style="max-width: 400px;"
        />

        <!-- ========================================== -->
        <!-- 區塊 A：用 computed 篩選（看 console）       -->
        <!-- ========================================== -->
        <h5 class="q-mb-sm">Computed 篩選結果</h5>
        <p class="text-caption">引用 3 次，觀察 console 印了幾次 "computed 執行了"</p>
        <div class="q-gutter-sm q-mb-sm">
          <q-chip v-for="p in filteredByComputed" :key="'c-' + p.id" :color="p.color" text-color="white">
            {{ p.name }}
          </q-chip>
        </div>
        <p>共 {{ filteredByComputed.length }} 筆</p>
        <p>第一筆：{{ filteredByComputed[0]?.name ?? '無' }}</p>

        <q-separator class="q-my-lg" />

        <!-- ========================================== -->
        <!-- 區塊 B：用 method 篩選（看 console）         -->
        <!-- ========================================== -->
        <h5 class="q-mb-sm">Method 篩選結果</h5>
        <p class="text-caption">引用 3 次，觀察 console 印了幾次 "method 執行了"</p>
        <div class="q-gutter-sm q-mb-sm">
          <q-chip v-for="p in filterByMethod()" :key="'m-' + p.id" :color="p.color" text-color="white">
            {{ p.name }}
          </q-chip>
        </div>
        <p>共 {{ filterByMethod().length }} 筆</p>
        <p>第一筆：{{ filterByMethod()[0]?.name ?? '無' }}</p>

        <q-separator class="q-my-lg" />

        <!-- ========================================== -->
        <!-- 區塊 C：執行計數器                          -->
        <!-- ========================================== -->
        <h5 class="q-mb-sm">執行次數統計</h5>
        <div class="q-pa-md bg-grey-2 rounded-borders">
          <p>Computed 執行次數：{{ computedRunCount }}</p>
          <p>Method 執行次數：{{ methodRunCount }}</p>
          <p class="text-caption q-mt-sm">
            每次輸入搜尋文字時，computed 只執行 1 次（因為依賴 searchText 變了），
            但 method 執行 3 次（template 中引用了 3 次）。
          </p>
        </div>

        <q-separator class="q-my-lg" />

        <!-- ========================================== -->
        <!-- 區塊 D：watch 示範                          -->
        <!-- ========================================== -->
        <h5 class="q-mb-sm">Watch 監聽記錄</h5>
        <p class="text-caption">watch 在 searchText 變化時觸發，適合做副作用（如 API call、log）</p>
        <div class="q-pa-md bg-blue-1 rounded-borders" style="max-height: 200px; overflow-y: auto;">
          <p v-if="watchLog.length === 0" class="text-grey">尚未輸入搜尋文字</p>
          <p v-for="(log, i) in watchLog" :key="i" class="q-mb-xs">{{ log }}</p>
        </div>

      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

// ---- 資料 ----
const products = ref([
  { id: 1, name: 'iPhone 16', color: 'grey-8' },
  { id: 2, name: 'iPad Pro', color: 'blue' },
  { id: 3, name: 'MacBook Air', color: 'teal' },
  { id: 4, name: 'Apple Watch', color: 'red' },
  { id: 5, name: 'AirPods Pro', color: 'purple' },
  { id: 6, name: 'iMac', color: 'green' },
  { id: 7, name: 'Mac Mini', color: 'brown' },
  { id: 8, name: 'Apple TV', color: 'deep-orange' },
  { id: 9, name: 'HomePod', color: 'indigo' },
  { id: 10, name: 'Vision Pro', color: 'cyan' },
]);

const searchText = ref('');
const computedRunCount = ref(0);
const methodRunCount = ref(0);
const watchLog = ref([]);

// ---- Computed：有快取，依賴不變就不重算 ----
const filteredByComputed = computed(() => {
  computedRunCount.value++;
  console.log(`computed 執行了（第 ${computedRunCount.value} 次）`);

  if (!searchText.value) return products.value;
  const keyword = searchText.value.toLowerCase();
  return products.value.filter(p => p.name.toLowerCase().includes(keyword));
});

// ---- Method：每次呼叫都重新執行 ----
function filterByMethod() {
  methodRunCount.value++;
  console.log(`method 執行了（第 ${methodRunCount.value} 次）`);

  if (!searchText.value) return products.value;
  const keyword = searchText.value.toLowerCase();
  return products.value.filter(p => p.name.toLowerCase().includes(keyword));
}

// ---- Watch：監聽變化，適合做副作用 ----
watch(searchText, (newVal, oldVal) => {
  watchLog.value.unshift(
    `searchText: "${oldVal ?? ''}" → "${newVal ?? ''}"（符合 ${filteredByComputed.value.length} 筆）`
  );
});
</script>
