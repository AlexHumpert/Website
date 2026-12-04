import { lazy } from 'react';

// Interactive figures a post body can ask for with <div data-figure="name"></div>.
// PostPage mounts the matching component into that spot. Loaded on demand so
// the reading pages don't ship every figure.
export const FIGURES = {
  'ai-stack': lazy(() => import('./SovereigntyStack')),
};
