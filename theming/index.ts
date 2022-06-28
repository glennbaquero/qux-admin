import { extendTheme } from '@chakra-ui/react';
import components from './components';
import styles from './styles';

const theme = extendTheme({
  styles,
  components,
});

export default theme;
