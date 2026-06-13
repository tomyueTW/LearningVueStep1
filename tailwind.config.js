/** @type {import('tailwindcss').Config} */
module.exports = {
  // 掃描這些檔案裡用到的 class，只產生有用到的樣式（JIT）
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  // 所有 utility class 加上 tw- 前綴，避免與 Quasar class 衝突
  // 例：tw-flex / tw-p-4 / tw-text-sm
  prefix: 'tw-',
  theme: {
    extend: {},
  },
  corePlugins: {
    // 關閉 Tailwind 的 CSS reset（preflight），
    // 因為 Quasar 已經有自己的 reset，兩者同時開會互相干擾
    preflight: false,
  },
  plugins: [],
};
