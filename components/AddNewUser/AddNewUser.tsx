import { Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import { FC } from 'react';
import AddAccountStatus from './AddAccountStatus';
import AddPersonalInfo from './AddPersonalInfo';

const AddNewUser: FC = () => (
  <PageContainer>
    <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
      Add New User
    </Text>
    <Flex>
      <AddPersonalInfo />
      <AddAccountStatus />
    </Flex>
  </PageContainer>
);

export default AddNewUser;
