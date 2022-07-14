import { ChakraProvider } from '@chakra-ui/react';
import Modals from '@components/Modals';
import useUser from '@store/useUser';
import theme from '@theming/index';
import storage from 'constants/storage';
import { AppProps } from 'next/app';
import { FC, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from 'react-query';
import { ReactQueryDevtools } from 'react-query/devtools';

const queryClient = new QueryClient();

const App: FC<AppProps> = ({ Component, pageProps }) => {
  const setUser = useUser((e) => e.setUser);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const localData = localStorage.getItem(storage.QUX_USER_DETAILS);
      if (localData) {
        const details = JSON.parse(localData);
        setUser(details);
      }
    }
  }, [setUser]);

  return (
    <QueryClientProvider client={queryClient}>
      <ChakraProvider theme={theme}>
        <Component {...pageProps} />
        <Modals />
      </ChakraProvider>
      {typeof window !== 'undefined' && window.location.host === 'localhost:3000' && (
        <ReactQueryDevtools position="bottom-right" />
      )}
    </QueryClientProvider>
  );
};

export default App;
