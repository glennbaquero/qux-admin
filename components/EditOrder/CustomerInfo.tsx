import { Box, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FC } from 'react';

const CustomerInfo: FC<{ data?: any }> = ({ data }) => {
  return (
    <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Customer Info
          </Text>

          <FormContainer label="Full Name">
            <TextField
              defaultValue={data?.fullname ?? ''}
              type="text"
              isDisabled
              w="50%"
              canCopy
              copyData={data?.fullname}
            />
          </FormContainer>
          <FormContainer label="Email">
            <TextField
              defaultValue={data?.user?.email ?? ''}
              type="text"
              isDisabled
              canCopy
              copyData={data?.user?.email}
            />
          </FormContainer>
          <FormContainer label="Account Status">
            <TextField
              defaultValue={data?.user?.status ?? ''}
              type="text"
              isDisabled
              canCopy
              copyData={data?.user?.status}
            />
          </FormContainer>
        </Box>
      </Stack>
    </Box>
  );
};

export default CustomerInfo;
