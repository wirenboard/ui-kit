import { render, type RenderOptions } from '@testing-library/react';
import { type ReactElement } from 'react';
import { UiKitProvider } from '@/provider';
import { type UiKitProviderProps } from '@/provider/types';

interface KitRenderOptions extends RenderOptions {
  providerProps?: Omit<UiKitProviderProps, 'children'>;
}

function renderWithProvider(ui: ReactElement, { providerProps, ...options }: KitRenderOptions = {}) {
  return render(ui, {
    wrapper: ({ children }) => <UiKitProvider {...providerProps}>{children}</UiKitProvider>,
    ...options,
  });
}

export * from '@testing-library/react';
export { renderWithProvider as render };
