<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-cyan-8 text-white">
      <q-toolbar>
        <q-toolbar-title>3.2 練習題：使用者個人卡片</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <q-page padding>

        <p class="text-caption q-mb-md">
          目標：用 <code>tw-*</code> 排版、用 BEM（<code>.user-card__*</code>）做結構與狀態樣式。
          完成下方 TODO 後，下面的卡片應該要長得「整齊、有狀態色」。
        </p>

        <!-- ============================================ -->
        <!-- TODO 1：卡片容器排版                          -->
        <!--   讓卡片橫向排列、可換行、卡片間有間距          -->
        <!--   提示：tw-flex tw-flex-wrap tw-gap-4          -->
        <!-- ============================================ -->
        <div class="tw-flex tw-flex-wrap tw-gap-4">

          <div
            v-for="user in users"
            :key="user.id"
            class="user-card"
          >
            <!-- ============================================ -->
            <!-- TODO 2：卡片內部用 Tailwind 排版              -->
            <!--   - 整張卡片內距 (tw-p-4)                    -->
            <!--   - 頭像與文字「水平排列、垂直置中、有間距」    -->
            <!--     提示：tw-flex tw-items-center tw-gap-3   -->
            <!-- ============================================ -->
            <div class="user-card__body tw-flex tw-items-center tw-gap-3 tw-p-4">
              <!-- 頭像（用名字第一個字當 avatar）-->
              <div class="user-card__avatar">
                {{ user.name.charAt(0) }}
              </div>

              <div>
                <!-- TODO 3：名字用 Tailwind 設成粗體、文字稍大、去掉預設 margin -->
                <!--   提示：tw-font-bold tw-text-base tw-m-0 -->
                <h3 class="user-card__name tw-font-bold tw-text-base tw-m-0">{{ user.name }}</h3>

                <p class="user-card__role">{{ user.role }}</p>

                <!-- TODO 4：狀態徽章 — 用 BEM modifier 控制顏色 -->
                <!--   online → 綠、away → 橘、offline → 灰      -->
                <!--   這裡的 class 綁定已給，你要去 <style> 補樣式 -->
                <span
                  class="user-card__status"
                  :class="`user-card__status--${user.status}`"
                >
                  {{ statusLabel[user.status] }}
                </span>
              </div>
            </div>

          </div>

        </div>

      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue';

const statusLabel = {
  online: '線上',
  away: '離開',
  offline: '離線',
};

const users = ref([
  { id: 1, name: 'Alice', role: '前端工程師', status: 'online' },
  { id: 2, name: 'Bob', role: '後端工程師', status: 'away' },
  { id: 3, name: 'Charlie', role: 'UI 設計師', status: 'offline' },
  { id: 4, name: 'Diana', role: '產品經理', status: 'online' },
]);
</script>

<style scoped lang="scss">
// ============================================================
// BEM 樣式練習區
// ============================================================

// Block（已給基本框）
.user-card {
  width: 260px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: #fff;
}

// 頭像（已給）
.user-card__avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #00838f;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
  flex-shrink: 0;
}

.user-card__role {
  font-size: 13px;
  color: #888;
  margin: 2px 0 6px;
}

// 狀態徽章基本樣式（已給）
.user-card__status {
  display: inline-block;
  border-radius: 10px;
  padding: 2px 10px;
  font-size: 12px;
  color: #fff;

  &--online  { background: #4caf50;}
  &--away    { background: #ff9800;}
  &--offline { background: #9e9e9e;}
}

// ============================================================
// TODO 5：補上三個狀態 modifier 的背景色
//   .user-card__status--online  → 綠色 (#4caf50)
//   .user-card__status--away    → 橘色 (#ff9800)
//   .user-card__status--offline → 灰色 (#9e9e9e)
// 寫法參考 Demo 的 .book-card__badge--xxx
// ============================================================

</style>
