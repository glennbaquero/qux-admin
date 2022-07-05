import { createStandaloneToast } from '@chakra-ui/react';
import theme from '@theming/index';

export const toast = (
  title: string,
  option?: {
    status?: 'error' | 'success' | 'info';
  },
  message?: string
): void => {
  createStandaloneToast({ theme })({
    title,
    status: 'success',
    duration: 3000,
    isClosable: true,
    description: message,
    position: 'top',
    ...option,
  });
};
