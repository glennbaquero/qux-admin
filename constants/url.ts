export const isBrowser = typeof window !== 'undefined';

export const isLocalHost = (): boolean => {
  // eslint-disable-next-line no-console
  console.log(isBrowser && location.hostname, 'test');
  return isBrowser ? location.hostname === 'localhost' || location.hostname === '127.0.0.1' : false;
};

export const STAGING_URL = !isLocalHost() ? 'https://api.qux.tv' : 'https://api.quxtech.tv';
