import { Box, Button, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/FormContainer/TextField';
import useNavigation from '@store/useNavigation';
import useUpdateModal from '@store/useUpdateModal';
import { FC } from 'react';

const PersonalInfo: FC = () => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { setTitleAndContent, setVisible } = useUpdateModal((e) => ({
    setTitleAndContent: e.setTitleAndContent,
    setVisible: e.setVisible,
  }));

  return (
    <Box bg="gray.600" w="540px" h="865px" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="19rem">
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Name
          </Text>
          <FormContainer label="First Name">
            <TextField defaultValue="Justin Aries" type="text" />
          </FormContainer>
          <FormContainer label="Last Name">
            <TextField defaultValue="Galvez" type="text" />
          </FormContainer>
          <Box mb="30px">
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
              Contact Information
            </Text>
          </Box>
          <FormContainer label="Email">
            <TextField defaultValue="jgalvez@quxtech.com" type="email" />
          </FormContainer>
          <FormContainer label="Phone">
            <TextField defaultValue="(877) 700-QUX" type="number" />
          </FormContainer>
          <Box mb="30px">
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
              Contact Information
            </Text>
          </Box>
          <FormContainer label="Password Reset">
            <Button borderRadius="5px" variant="transparent">
              Send Reset Link
            </Button>
          </FormContainer>
        </Box>
        <Stack direction="row" spacing="23px" justifyContent="flex-end">
          <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('all-users')}>
            Cancel
          </Button>
          <Button
            borderRadius="5px"
            variant="success"
            onClick={(): void => {
              setTitleAndContent(`Update user Info`, `Are you sure you want to update the user's information`);
              setVisible(true);
            }}
          >
            Update Portal
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default PersonalInfo;
