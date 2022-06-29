import { ChakraProvider } from '@chakra-ui/react';
import Modals from '@components/Modals';
import theme from '@theming/index';
import { AppProps } from 'next/app';
import { FC } from 'react';
import { QueryClient, QueryClientProvider } from 'react-query';

const queryClient = new QueryClient();

const App: FC<AppProps> = ({ Component, pageProps }) => (
  <QueryClientProvider client={queryClient}>
    <ChakraProvider theme={theme}>
      <Component {...pageProps} />
      <Modals />
    </ChakraProvider>
  </QueryClientProvider>
);

export default App;
