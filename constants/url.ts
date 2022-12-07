export const isBrowser = typeof window !== 'undefined';

export const isLocalHost = (): boolean => {
  return isBrowser ? location.hostname === 'localhost' || location.hostname === '127.0.0.1' : false;
};

export const STAGING_URL = !isLocalHost() ? 'https://api.qux.tv' : 'https://api.quxtech.tv';
