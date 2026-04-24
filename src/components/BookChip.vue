<template>
  <q-chip
    :color="chipColor"
    text-color="white"
    clickable
    removable
    @click="$emit('cycle')"
    @remove="$emit('delete')"
  >
    {{ title }}（{{ status }}）
  </q-chip>
</template>

<script setup>
// ---- Props：從父元件接收資料（唯讀） ----
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    required: true,
    validator: (val) => ['want', 'reading', 'done'].includes(val),
  },
});

// ---- Emit：定義可以發給父元件的事件 ----
defineEmits(['cycle', 'delete']);

// ---- Computed：根據 props 計算衍生值 ----
import { computed } from 'vue';

const chipColor = computed(() => {
  if (props.status === 'want') return 'blue';
  if (props.status === 'reading') return 'orange';
  return 'green';
});
</script>
