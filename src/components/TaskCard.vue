<template>
  <!-- TODO 1：用 q-card 顯示任務卡片 -->
  <!-- 需要顯示：title、priority（用 q-badge）、完成狀態 -->
  <!-- 點擊卡片 → emit('toggle') -->
  <!-- 點刪除按鈕 → emit('delete') -->

  <!-- 提示結構： -->
  <q-card flat bordered class="q-pa-sm" clickable @click="$emit('toggle')">
    <div class="row items-center q-gutter-sm">
      <q-checkbox :model-value="done" @update:model-value="$emit('toggle')" /> <!-- 注意 -->
      <span :class="{ 'text-strike': done }">{{ title }}</span>
      <q-space />
      <q-badge :color="priorityColor">{{ priority }}</q-badge>
      <q-btn flat round dense icon="delete" color="red" @click.stop="$emit('delete')" />
    </div>
  </q-card>
</template>

<script setup>
// TODO 2：定義 props
// - title: String, required
// - priority: String, required ('high' | 'medium' | 'low')
// - done: Boolean, required
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  priority: {
    type: String,
    required: true,
    validator: (val) => ['high', 'medium', 'low'].includes(val), // 注意
  },
  done: {
    type: Boolean,
    required: true
  }
})

// TODO 3：定義 emits
// - 'toggle'：切換完成狀態
// - 'delete'：刪除任務
defineEmits(['toggle', 'delete']);


// TODO 4：寫一個 computed 叫 priorityColor
// - 'high' → 'red'
// - 'medium' → 'orange'
// - 'low' → 'grey'
import { computed } from 'vue';

const priorityColor = computed(() => {
  if (props.priority === 'high') return 'red';
  if (props.priority === 'medium') return 'orange';
  return 'grey'
})

</script>
