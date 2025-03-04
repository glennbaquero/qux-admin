import { Box, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FC } from 'react';

const ReferralInfo: FC<{ data?: any }> = ({ data }) => {
  return (
    <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Referrer Info (Total invited {data?.total})
          </Text>

          <FormContainer label="Code">
            <TextField defaultValue={data?.code ?? ''} type="text" isDisabled />
          </FormContainer>

          <FormContainer label="Email">
            <TextField defaultValue={data?.email ?? ''} type="text" isDisabled />
          </FormContainer>
        </Box>
      </Stack>
    </Box>
  );
};

export default ReferralInfo;
