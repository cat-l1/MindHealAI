// src/env.d.ts
/// <reference types="vite/client" />

// 关键：告诉 TS 所有 .vue 文件的类型
declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<{}, {}, any>;
  export default component;
}