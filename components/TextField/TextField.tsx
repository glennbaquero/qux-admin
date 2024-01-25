import { CopyIcon, ViewIcon, ViewOffIcon } from '@chakra-ui/icons';
import { Box, Button, Input, InputGroup, InputProps, InputRightElement, Spinner } from '@chakra-ui/react';
import { FC, useState } from 'react';

const TextField: FC<
  InputProps & { isPassword?: boolean; loading?: boolean; placeholder?: string; canCopy?: boolean; copyData?: any }
> = ({ isPassword, loading, placeholder, canCopy, copyData, ...restProp }) => {
  const [hidePassword, setHidePassword] = useState(true);

  return (
    <InputGroup>
      <Input
        {...restProp}
        h="25px"
        w="250px"
        borderRadius={0}
        bg={restProp.defaultValue ? 'gray.50' : 'white'}
        border="transparent"
        _placeholder={{
          color: 'black',
        }}
        placeholder={placeholder}
        {...(isPassword && {
          type: hidePassword ? 'password' : 'text',
        })}
        color="black"
        fontSize="14px"
        lineHeight="1rem"
        fontWeight={400}
      />
      {canCopy ? (
        <>
          <Button
            variant="ghost"
            colorScheme="black"
            height="24px"
            onClick={(): void => {
              navigator.clipboard.writeText(copyData);
            }}
          >
            <CopyIcon />
          </Button>
        </>
      ) : (
        ''
      )}
      {isPassword && (
        <InputRightElement>
          <Box
            onClick={(): void => setHidePassword((e) => !e)}
            cursor="pointer"
            transition="0.25s ease-in"
            h="25px"
            w="250px"
            color="gray.400"
            mb="15px"
            ml="12px"
          >
            {hidePassword ? <ViewIcon /> : <ViewOffIcon />}
          </Box>
        </InputRightElement>
      )}

      {loading && (
        <Box pos="absolute" top={0} right={0} mt=".75rem" mr="1rem">
          <Spinner color="blue.200" />
        </Box>
      )}
    </InputGroup>
  );
};

export default TextField;
