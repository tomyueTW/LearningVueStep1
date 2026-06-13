# 4.1 專案起手式

> 週次：第四週 | 狀態：⏭️ 跳過（專案結束，未進行）

## 學習目標

將所學應用到個人專案中，使用 Quasar CLI 建立 VibeGrid (16-pad drum machine)。

## 重點知識

### Quasar CLI 初始化

```bash
# 安裝 Quasar CLI
npm install -g @quasar/cli

# 建立新專案
npm init quasar

# 啟動開發伺服器
quasar dev
```

### v-for 渲染 16 個格子

```vue
<template>
  <div class="grid-container">
    <div
      v-for="pad in pads"
      :key="pad.id"
      class="pad"
      :class="{ 'pad--active': pad.active }"
      @click="togglePad(pad.id)"
    >
      {{ pad.id }}
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue';

const pads = reactive(
  Array.from({ length: 16 }, (_, i) => ({
    id: i + 1,
    active: false,
    sound: null,
  }))
);

function togglePad(id) {
  const pad = pads.find(p => p.id === id);
  pad.active = !pad.active;
}
</script>
```

### 統一的 State 管理

```js
// 使用 reactive 管理整個應用的狀態
const appState = reactive({
  bpm: 120,
  isPlaying: false,
  currentStep: 0,
  pads: Array.from({ length: 16 }, (_, i) => ({
    id: i + 1,
    active: false,
  })),
});
```

## 練習作業

- [ ] 練習 1：使用 Quasar CLI 初始化 VibeGrid 專案
- [ ] 練習 2：用 `v-for` 渲染 16 個格子的 UI
- [ ] 練習 3：實作點擊格子切換 active 狀態（搭配視覺回饋）
- [ ] 練習 4：使用統一的 state 管理所有格子的狀態
- [ ] 練習 5：加入 CSS Grid 或 Flexbox 完成 4x4 佈局

## 自我檢核

- [ ] 能使用 Quasar CLI 建立並啟動專案
- [ ] 能用 `v-for` 搭配動態資料渲染 UI
- [ ] 能使用 reactive 管理多個元素的共用狀態
- [ ] 能實作基本的使用者互動（click, toggle）
- [ ] 專案結構清晰，元件拆分合理

## 學習筆記

（完成學習後在此記錄心得與發現）
