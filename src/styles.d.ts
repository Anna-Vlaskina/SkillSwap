
/**
 * Объявление типа для CSS-модулей
 * * Это позволяет TypeScript видеть, что импорт из '*.module.css'
 * является объектом с строковыми ключами.
 */

/// <reference types="vite-plugin-svgr/client" />

declare module '*.module.css' {
  const classes: {[key: string]: string};
  export default classes;
}

declare module '*.svg' {
  import React = require('react');
  // Объявляем, что можно импортировать ReactComponent
  export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  const src: string;
  export default src;
}