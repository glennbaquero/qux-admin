type Status = 'error' | 'success';
type toast = (q) => string | number | undefined;

export const Toast = (
  toastAlert: toast,
  title: string,
  status: Status,
  message?: string
): string | number | undefined =>
  toastAlert({
    title,
    status,
    duration: 3000,
    isClosable: true,
    description: message,
    position: 'top',
  });
