import { useEffect, useRef } from'react';
import { UseInfiniteScrollProps } from'./types';

/**
 * Универсальный хук для бесконечной прокрутки
 */
export const useInfiniteScroll = <T extends Element>({
  target,
  onLoadMore,
  hasMore,
  enabled = true,
  rootMargin = '0px',
  threshold = 0.1,
  isLoading = false,
}: UseInfiniteScrollProps<T>) => {
const observerRef = useRef<IntersectionObserver | null>(null);

useEffect(() => {
// SSR-safe: IntersectionObserver доступен только в браузере
if (!enabled || !target.current || !hasMore || isLoading || typeof IntersectionObserver === 'undefined') {
return;
    }

// Колбэк для observer
const callback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
if (entry.isIntersecting&& !isLoading && hasMore) {
onLoadMore();
        }
      });
    };

    observerRef.current = new IntersectionObserver(callback, {
root: null,
      rootMargin,
      threshold,
    });

const el = target.current;
    observerRef.current.observe(el);

// Cleanup при размонтировании
return() => {
if (observerRef.current&& el) {
        observerRef.current.unobserve(el);
      }
    };
  }, [target, onLoadMore, hasMore, enabled, isLoading, rootMargin, threshold]);
};
