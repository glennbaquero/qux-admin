import { Box, BoxProps } from '@chakra-ui/react';
import { FC } from 'react';

const PageContainer: FC<BoxProps> = ({ children, ...rest }) => (
  <Box
    mx="33px"
    w="100%"
    h="calc(100vh - 119px)"
    overflowX="hidden"
    overflowY="auto"
    className="custom-scroll"
    {...rest}
  >
    {children}
  </Box>
);

export default PageContainer;
