import { Box, BoxProps } from '@chakra-ui/react';
import { FC } from 'react';

const PageContainer: FC<BoxProps> = ({ children, ...rest }) => (
  <Box mx="33px" w="100%" {...rest}>
    {children}
  </Box>
);

export default PageContainer;
