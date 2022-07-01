import { Box, BoxProps, Flex, FormControl, FormErrorMessage, FormLabel } from '@chakra-ui/react';
import { FC } from 'react';

const FormContainer: FC<BoxProps & { label: string; errorMessage?: string; hideErrorMessage?: boolean }> = ({
  label,
  children,
  errorMessage,
  hideErrorMessage,
  ...rest
}) => {
  return (
    <FormControl isInvalid={Boolean(errorMessage)}>
      <Flex alignSelf="center" mb="30px" {...rest}>
        <FormLabel
          htmlFor={label}
          fontSize="14px"
          lineHeight="1rem"
          fontWeight={400}
          mt="1.5"
          d="flex"
          justifyContent="start"
          w="23%"
        >
          {label}
        </FormLabel>
        <Box pos="relative">
          {children}
          {errorMessage && !hideErrorMessage && (
            <FormErrorMessage pos="absolute" fontSize="0.9rem" mb="0" color="danger">
              {errorMessage}
            </FormErrorMessage>
          )}
        </Box>
      </Flex>
    </FormControl>
  );
};

export default FormContainer;
