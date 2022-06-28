import { ChakraProvider } from '@chakra-ui/react';
import UnbanTheAccountModal from '@components/Modals/UnbanTheAccountModal';
import theme from '@theming/index';
import { AppProps } from 'next/app';
import { FC } from 'react';

const App: FC<AppProps> = ({ Component, pageProps }) => (
  <ChakraProvider theme={theme}>
    <Component {...pageProps} />
    <UnbanTheAccountModal />
  </ChakraProvider>
);

export default App;
