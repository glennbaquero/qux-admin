export const toFullName = (
  { firstName = '', lastName = '' } = { firstName: '', lastName: '' },
) => {
  if (!firstName && !lastName) return 'No name';
  if (!firstName || !lastName)
    return `${capitalizeFirstLetter(lastName)} ${capitalizeFirstLetter(
      firstName,
    )}`;
  return `${capitalizeFirstLetter(lastName)}, ${capitalizeFirstLetter(
    firstName,
  )}`;
};

export const calculateFileSize = (size = 0) => {
  const kilobyte = size / 1024;
  const megabyte = kilobyte / 1024;

  if (megabyte < 1) return `${kilobyte.toFixed(2)}KB`;
  return `${megabyte.toFixed(2)}MB`;
};

export const splitText = (string = '', delimiter = '') =>
  string.split(delimiter);

export const pascalizeText = (string = '') =>
  string
    .split(' ')
    .map(pascalCase)
    .join(' ');

export const capitalizeFirstLetter = name =>
  name[0].toUpperCase() + name.substring(1);

export const createToken = userToken =>
  `${userToken.tokenType} ${userToken.accessToken}`;

export const pascalCase = str => str.charAt(0).toUpperCase() + str.substring(1);

export const truncateWithEllipses = (text, max, ellipses = '...') =>
  text.substr(0, max - 1) + (text.length > max ? ellipses : '');

export const getFirstLetter = (s = '') => s[0] || '';

export const getInitials = (name = '') => {
  const initials = name.match(/\b\w/g) || [];
  return ((initials.shift() || '') + (initials.pop() || '')).toUpperCase();
};

export const transformCardNumberString = (source, char, replaceChar) => {
  const sourceStr = source;
  let newStr = '';
  newStr = sourceStr.replace(/X/g || /x/g, replaceChar);

  return newStr;
};

export const formatString = (source, char, replaceChar) => {
  const src = source;
  let newStr = '';
  const identStr = new RegExp(char, 'g');

  newStr = src.replace(identStr, replaceChar);

  return newStr;
};
