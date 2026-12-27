import { StrictMode } from 'react';
import { RouterProvider, type RouteState } from './lib/router';
import { App } from './App';

/** The whole app, the same in the browser and in the build that writes the pages. */
export function Root({ initial }: { initial: RouteState }) {
  return (
    <StrictMode>
      <RouterProvider initial={initial}>
        <App />
      </RouterProvider>
    </StrictMode>
  );
}
