// @vitest-environment happy-dom
import { focusToMainContent } from './focus-content';

describe('focusToMainContent', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = '';
  });

  test('focuses the page heading once the delay runs out', () => {
    document.body.innerHTML = '<main><h1 tabindex="-1">Title</h1></main>';
    focusToMainContent(300);
    vi.advanceTimersByTime(300);
    expect(document.activeElement?.tagName).toBe('H1');
  });

  test('does nothing when the page is gone before the delay runs out', () => {
    document.body.innerHTML = '<main><h1 tabindex="-1">Title</h1></main>';
    focusToMainContent(300);
    document.body.innerHTML = '';
    expect(() => vi.advanceTimersByTime(300)).not.toThrow();
  });
});
