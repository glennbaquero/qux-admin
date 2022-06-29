import { ChakraProvider } from '@chakra-ui/react';
import DeleteAccountInfoModal from '@components/Modals/DeleteAccountInfoModal';
import UnbanTheAccountModal from '@components/Modals/UnbanTheAccountModal';
import theme from '@theming/index';
import { AppProps } from 'next/app';
import { FC } from 'react';
import { QueryClient, QueryClientProvider } from 'react-query';

const queryClient = new QueryClient();

const App: FC<AppProps> = ({ Component, pageProps }) => (
  <QueryClientProvider client={queryClient}>
    <ChakraProvider theme={theme}>
      <Component {...pageProps} />
      <UnbanTheAccountModal />
      <DeleteAccountInfoModal />
    </ChakraProvider>
  </QueryClientProvider>
);

export default App;
