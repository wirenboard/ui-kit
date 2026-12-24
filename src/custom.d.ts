declare module '*.svg' {
  import { type FC, type SVGProps } from 'react';

  interface CustomSVGProps extends SVGProps<SVGSVGElement> {
    title?: string;
    className?: string;
  }

  export const ReactComponent: FC<CustomSVGProps>;
  const src: FC<CustomSVGProps>;
  export default src;
}

declare module '*.css' {}

declare module '*.css?raw' {
  const css: string;
  export default css;
}
