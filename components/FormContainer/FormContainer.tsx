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
    // <FormControl isInvalid={Boolean(errorMessage)}>
    //   <Box mb={{ base: '3', md: '5' }} {...rest}>
    //     <FormLabel
    //       fontSize="0.9rem"
    //       mb="0.3rem"
    //       color="gray.200"
    //       htmlFor={label}
    //       {...(!label && {
    //         h: '1.3125rem',
    //       })}
    //     >
    //       {label}
    //     </FormLabel>
    //     {children}
    //     {errorMessage && !hideErrorMessage && (
    //       <SlideFade in={true} offsetY="-1rem">
    //         <FormErrorMessage fontSize="0.9rem" mb="0" color="basecolor">
    //           {errorMessage}
    //         </FormErrorMessage>
    //       </SlideFade>
    //     )}
    //   </Box>
    // </FormControl>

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
        <Box>
          {children}
          {errorMessage && !hideErrorMessage && (
            <FormErrorMessage fontSize="0.9rem" mb="0" color="danger">
              {errorMessage}
            </FormErrorMessage>
          )}
        </Box>
      </Flex>
    </FormControl>
  );
};

export default FormContainer;
