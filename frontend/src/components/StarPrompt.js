import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Icons } from './Icons';

export const STAR_PROMPT_STORAGE_KEY = 'app_watch_star_prompt_dismissed';
export const DEFAULT_REPO_URL = 'https://github.com/RajnishOne/app-watch';

export function StarPrompt({ repoUrl = DEFAULT_REPO_URL }) {
  const [isDismissed, setIsDismissed] = useState(() => {
    try {
      return localStorage.getItem(STAR_PROMPT_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [isClosing, setIsClosing] = useState(false);
  const dismissTimerRef = useRef(null);

  useEffect(() => {
    window.__showStarPrompt = () => {
      setIsClosing(false);
      setIsDismissed(false);
    };
    window.__resetStarPrompt = () => {
      try {
        localStorage.removeItem(STAR_PROMPT_STORAGE_KEY);
      } catch (e) {
        // ignore
      }
      setIsClosing(false);
      setIsDismissed(false);
    };

    return () => {
      delete window.__showStarPrompt;
      delete window.__resetStarPrompt;
      if (dismissTimerRef.current) {
        clearTimeout(dismissTimerRef.current);
      }
    };
  }, []);

  const handleDismiss = useCallback(() => {
    try {
      localStorage.setItem(STAR_PROMPT_STORAGE_KEY, 'true');
    } catch (e) {
      // ignore
    }
    setIsClosing(true);
    if (dismissTimerRef.current) {
      clearTimeout(dismissTimerRef.current);
    }
    dismissTimerRef.current = setTimeout(() => {
      setIsDismissed(true);
      setIsClosing(false);
      dismissTimerRef.current = null;
    }, 200);
  }, []);

  if (isDismissed) return null;

  return (
    <div
      className={`star-banner ${isClosing ? 'star-banner-closing' : ''}`}
      role="region"
      aria-label="Star on GitHub prompt"
    >
      <div className="star-banner-content">
        <span className="star-banner-icon" aria-hidden="true">
          <Icons.StarFilled />
        </span>
        <span className="star-banner-text">
          <strong>Are you liking App Watch?</strong> Please consider giving a star to this project on GitHub.
        </span>
      </div>
      <div className="star-banner-actions">
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="star-banner-btn"
          onClick={handleDismiss}
        >
          <Icons.StarFilled />
          <span>Star</span>
          <Icons.ExternalLink />
        </a>
        <button
          type="button"
          className="star-banner-close"
          onClick={handleDismiss}
          aria-label="Don't show again"
          title="Don't show again"
        >
          <Icons.Close />
        </button>
      </div>
    </div>
  );
}

export default StarPrompt;
