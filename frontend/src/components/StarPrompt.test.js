import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import {
  StarPrompt,
  STAR_PROMPT_STORAGE_KEY,
  DEFAULT_REPO_URL
} from './StarPrompt';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe('StarPrompt component', () => {
  let container = null;
  let root = null;

  beforeEach(() => {
    localStorage.clear();
    jest.useFakeTimers();
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      if (root) {
        root.unmount();
      }
    });
    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
    }
    container = null;
    root = null;
    jest.useRealTimers();
    localStorage.clear();
  });

  test('renders subtle inline banner when not dismissed', () => {
    act(() => {
      root.render(<StarPrompt />);
    });

    const banner = container.querySelector('.star-banner');
    expect(banner).not.toBeNull();
    expect(banner.textContent).toContain('Are you liking App Watch?');
    expect(banner.textContent).toContain('Please consider giving a star to this project on GitHub');

    const starBtn = container.querySelector('a.star-banner-btn');
    expect(starBtn).not.toBeNull();
    expect(starBtn.getAttribute('href')).toBe(DEFAULT_REPO_URL);
    expect(starBtn.getAttribute('target')).toBe('_blank');
  });

  test('does not render if already dismissed in localStorage', () => {
    localStorage.setItem(STAR_PROMPT_STORAGE_KEY, 'true');

    act(() => {
      root.render(<StarPrompt />);
    });

    expect(container.querySelector('.star-banner')).toBeNull();
  });

  test('clicking Star on GitHub saves dismissed state permanently and closes', () => {
    act(() => {
      root.render(<StarPrompt />);
    });

    const starBtn = container.querySelector('a.star-banner-btn');
    expect(starBtn).not.toBeNull();

    act(() => {
      starBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });

    expect(localStorage.getItem(STAR_PROMPT_STORAGE_KEY)).toBe('true');

    act(() => {
      jest.advanceTimersByTime(250);
    });

    expect(container.querySelector('.star-banner')).toBeNull();
  });

  test('clicking close (X) button saves dismissed state permanently and closes', () => {
    act(() => {
      root.render(<StarPrompt />);
    });

    const closeBtn = container.querySelector('button.star-banner-close');
    expect(closeBtn).not.toBeNull();

    act(() => {
      closeBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });

    expect(localStorage.getItem(STAR_PROMPT_STORAGE_KEY)).toBe('true');

    act(() => {
      jest.advanceTimersByTime(250);
    });

    expect(container.querySelector('.star-banner')).toBeNull();
  });

  test('window.__resetStarPrompt clears localStorage and reveals banner', () => {
    localStorage.setItem(STAR_PROMPT_STORAGE_KEY, 'true');

    act(() => {
      root.render(<StarPrompt />);
    });

    expect(container.querySelector('.star-banner')).toBeNull();

    act(() => {
      window.__resetStarPrompt();
    });

    expect(localStorage.getItem(STAR_PROMPT_STORAGE_KEY)).toBeNull();
    expect(container.querySelector('.star-banner')).not.toBeNull();
  });
});
