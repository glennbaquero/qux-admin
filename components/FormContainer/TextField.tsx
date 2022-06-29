import { Input, InputProps } from '@chakra-ui/react';
import { FC } from 'react';

const TextField: FC<InputProps> = ({ ...restProp }) => {
  return (
    <Input
      h="25px"
      w="250px"
      borderRadius={0}
      bg={restProp.defaultValue ? '#a3a3a3' : 'white'}
      border="transparent"
      _placeholder={{
        color: 'black',
      }}
      defaultValue={restProp.defaultValue}
      color="black"
      fontSize="14px"
      lineHeight="1rem"
      fontWeight={400}
    />
  );
};

export default TextField;
