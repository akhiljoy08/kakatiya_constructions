/// <reference types="vite/client" />

// Uppercase extension (camera exports), not covered by vite/client
declare module '*.PNG' {
  const src: string;
  export default src;
}
