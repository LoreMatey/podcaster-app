import type { Podcast } from '../types';

class CacheService {
  private static readonly ONE_DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;

  public setEntry(key: string, data: Podcast[]): void {
    const cacheEntry = {
      data,
      timestamp: Date.now(),
    };
    localStorage.setItem(key, JSON.stringify(cacheEntry));
  }

  public getEntry(key: string): Podcast[] | null {
    const cachedEntry = localStorage.getItem(key);
    if (!cachedEntry) {
      return null;
    }

    try {
      const { data, timestamp } = JSON.parse(cachedEntry);
      const isExpired =
        Date.now() - timestamp > CacheService.ONE_DAY_IN_MILLISECONDS;
      if (isExpired) {
        localStorage.removeItem(key);
        return null;
      }
      return data;
    } catch (error) {
      console.error('Error parsing cached entry:', error);
      return null;
    }
  }
}
export default new CacheService();
