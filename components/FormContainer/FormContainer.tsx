import { BoxProps, Flex, FormControl, FormLabel } from '@chakra-ui/react';
import { FC } from 'react';

const InputForm: FC<BoxProps & { label: string }> = ({ label, children }) => (
  <FormControl>
    <Flex alignSelf="center" mb="30px">
      <FormLabel
        htmlFor={label}
        fontSize="14px"
        lineHeight="1rem"
        fontWeight={400}
        mt="1.5"
        d="flex"
        justifyContent="start"
        w="23%"
        alignSelf="center"
      >
        {label}
      </FormLabel>
      {children}
    </Flex>
  </FormControl>
);

export default InputForm;
