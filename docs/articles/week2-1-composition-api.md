# 2.1 Composition API (Setup)

> 週次：第二週 | 狀態：✅ 完成 (2026-05-08)

## 學習目標

理解 Vue 3 與 ExtJS 的本質差異——從操作 DOM 轉向操作 Data。

## 重點知識

### ref vs reactive

```js
import { ref, reactive } from 'vue';

// ref：用於原始值（string, number, boolean）
const count = ref(0);
console.log(count.value); // 0（在 script 中需要 .value）
// 在 template 中自動解包，不需要 .value

// reactive：用於物件或陣列
const state = reactive({
  name: 'Tom',
  items: [],
});
console.log(state.name); // 'Tom'（不需要 .value）
```

**選擇原則：**
- 原始值 → `ref`
- 物件/陣列 → `reactive` 或 `ref` 皆可
- 如果需要整個替換物件 → 用 `ref`（reactive 不能重新賦值）

### Props 單向資料流

```vue
<!-- 父元件 -->
<TagComponent :label="tagName" :color="tagColor" />

<!-- 子元件 TagComponent.vue -->
<script setup>
const props = defineProps({
  label: { type: String, required: true },
  color: { type: String, default: 'primary' },
});
// props 是唯讀的，不能在子元件中修改
</script>
```

### Emit 事件傳遞

```vue
<!-- 子元件 -->
<script setup>
const emit = defineEmits(['update', 'delete']);

function handleClick() {
  emit('update', { id: 1, value: 'new' });
}
</script>

<!-- 父元件 -->
<TagComponent @update="onTagUpdate" @delete="onTagDelete" />
```

**與 ExtJS 的對比：**
- ExtJS：直接操作 DOM 元素，`Ext.get('myEl').setStyle(...)`
- Vue 3：修改資料，DOM 自動更新（響應式）

## 練習作業

把 `<q-chip>` 邏輯封裝成一個獨立的 `TagComponent.vue`。

- [ ] 練習 1：建立 `TagComponent.vue`，接收 `label` 和 `color` 作為 props
- [ ] 練習 2：在父元件中使用 `v-for` 渲染多個 `TagComponent`
- [ ] 練習 3：實作 `emit` 讓子元件可以通知父元件刪除標籤
- [ ] 練習 4：使用 `ref` 管理標籤列表的狀態

## 自我檢核

- [ ] 能解釋 ref 與 reactive 的差異
- [ ] 能正確定義和使用 props
- [ ] 能使用 emit 實現子傳父的事件機制
- [ ] 能解釋「單向資料流」的意義
- [ ] 能說明 Vue 響應式系統的基本原理

## 學習筆記

（完成學習後在此記錄心得與發現）
