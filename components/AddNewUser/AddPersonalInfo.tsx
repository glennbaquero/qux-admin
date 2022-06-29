import { Box, Button, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/FormContainer/TextField';
import useNavigation from '@store/useNavigation';
import useUpdateUserInfoModal from '@store/useUpdateUserInfoModal';
import { FC } from 'react';

const AddPersonalInfo: FC = () => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const setVisible = useUpdateUserInfoModal((e) => e.setVisible);
  return (
    <Box bg="gray.600" w="540px" h="763px" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5em">
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Name
          </Text>
          <FormContainer label="First Name">
            <TextField type="text" />
          </FormContainer>
          <FormContainer label="Last Name">
            <TextField type="text" />
          </FormContainer>
          <Box mb="30px">
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
              Contact Information
            </Text>
          </Box>
          <FormContainer label="Email">
            <TextField type="email" />
          </FormContainer>
          <FormContainer label="Phone">
            <TextField type="number" />
          </FormContainer>
          <Box mb="30px">
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
              Username
            </Text>
          </Box>
          <FormContainer label="Username">
            <TextField type="text" />
          </FormContainer>
          <Box mb="30px">
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
              Password
            </Text>
          </Box>
          <Stack direction="row">
            <FormContainer label="Password">
              <Box mt="3px">
                <TextField type="password" />
              </Box>
              <Button variant="transparent" width="5rem" ml="18px">
                Generate
              </Button>
            </FormContainer>
          </Stack>
        </Box>
        <Stack direction="row" spacing="23px" justifyContent="flex-end">
          <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('all-users')}>
            Cancel
          </Button>
          <Button borderRadius="5px" variant="success" onClick={(): void => setVisible(true)}>
            Update Users
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default AddPersonalInfo;
