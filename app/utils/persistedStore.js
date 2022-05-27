import { persistedStoreVersion } from '../constants/version';

export const storageNames = {
  auth: 'auth',
};

// get specific store item
export const load = async key => {
  try {
    const result = await localStorage.getItem(
      `${persistedStoreVersion}-${key}`,
    );

    const data = JSON.parse(result);
    return data;
  } catch (err) {
    return err;
  }
};

// save to localStorage
export const save = async (key, data) => {
  await localStorage.setItem(
    `${persistedStoreVersion}-${key}`,
    JSON.stringify(data),
  );
};

// remove an item from localstorage
export const remove = async key => {
  await localStorage.removeItem(`${persistedStoreVersion}-${key}`);
};

export const cleaAll = async () => {
  await localStorage.clear();
};
