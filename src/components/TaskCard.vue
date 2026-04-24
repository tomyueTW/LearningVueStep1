<template>
  <!-- TODO 1：用 q-card 顯示任務卡片 -->
  <!-- 需要顯示：title、priority（用 q-badge）、完成狀態 -->
  <!-- 點擊卡片 → emit('toggle') -->
  <!-- 點刪除按鈕 → emit('delete') -->

  <!-- 提示結構： -->
  <!-- <q-card flat bordered class="q-pa-sm" clickable @click="???"> -->
  <!--   <div class="row items-center q-gutter-sm"> -->
  <!--     <q-checkbox :model-value="???" @update:model-value="???" /> -->
  <!--     <span :class="{ 'text-strike': ??? }">{{ ??? }}</span> -->
  <!--     <q-space /> -->
  <!--     <q-badge :color="???">{{ ??? }}</q-badge> -->
  <!--     <q-btn flat round dense icon="delete" color="red" @click.stop="???" /> -->
  <!--   </div> -->
  <!-- </q-card> -->
</template>

<script setup>
// TODO 2：定義 props
// - title: String, required
// - priority: String, required ('high' | 'medium' | 'low')
// - done: Boolean, required


// TODO 3：定義 emits
// - 'toggle'：切換完成狀態
// - 'delete'：刪除任務


// TODO 4：寫一個 computed 叫 priorityColor
// - 'high' → 'red'
// - 'medium' → 'orange'
// - 'low' → 'grey'

</script>
