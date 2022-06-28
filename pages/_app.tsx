import { ChakraProvider } from '@chakra-ui/react';
import DeleteAccountInfoModal from '@components/Modals/DeleteAccountInfoModal';
import UnbanTheAccountModal from '@components/Modals/UnbanTheAccountModal';
import theme from '@theming/index';
import { AppProps } from 'next/app';
import { FC } from 'react';

const App: FC<AppProps> = ({ Component, pageProps }) => (
  <ChakraProvider theme={theme}>
    <Component {...pageProps} />
    <UnbanTheAccountModal />
    <DeleteAccountInfoModal />
  </ChakraProvider>
);

export default App;
