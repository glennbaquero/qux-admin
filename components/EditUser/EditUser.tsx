import { Box, Button, Flex, Stack, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import { FC } from 'react';
import AccountStatus from './AccountStatus';
import PersonalInfo from './PersonalInfo';

const EditUser: FC = () => {
  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        Justin Aries Galvez
      </Text>
      <Flex>
        <PersonalInfo />
        <Stack direction="column" spacing="20px">
          <Box bg="gray.600" w="540px" h="180px" borderRadius="10px">
            <Stack p="30px" direction="column" spacing="2rem">
              <Box>
                <Text fontSize="18px" fontWeight={600} lineHeight="1rem">
                  Suggested Change:
                </Text>
                <Text color="danger" mt="18px">
                  Ban the user
                </Text>
              </Box>
              <Box d="flex" justifyContent="flex-end">
                <Button borderRadius="5px" variant="transparent">
                  Accept Change
                </Button>
              </Box>
            </Stack>
          </Box>
          <AccountStatus />
        </Stack>
      </Flex>
    </PageContainer>
  );
};

export default EditUser;
