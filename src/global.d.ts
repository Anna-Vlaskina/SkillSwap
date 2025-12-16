declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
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
  const src: string;
  export { ReactComponent };
  export default src;
}
