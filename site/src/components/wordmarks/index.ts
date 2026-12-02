// Custom wordmarks, keyed by game slug. Games not listed here use the Default wordmark.
import FrostedCakeSort from './FrostedCakeSort.astro';

export const wordmarks: Record<string, typeof FrostedCakeSort> = {
  'frosted-cake-sort': FrostedCakeSort,
};
