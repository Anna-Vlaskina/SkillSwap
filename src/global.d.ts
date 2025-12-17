/**
 * Объявление типов для ассетов и CSS-модулей
 */

/// <reference types="vite-plugin-svgr/client" />

declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.svg' {
  import React = require('react');
  
  // React компонент для SVG (используется с vite-plugin-svgr)
  export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  
  // URL для стандартного импорта
  const src: string;
  export default src;
}

declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.svg' {
  import React from 'react';
  //Основной экспорт как React-компонент
  const ReactComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement> & {title?: string}>;
  //Дополнительный экспорт (для совместимости) как строка 

  export const src: string;
  export default ReactComponent;
}
