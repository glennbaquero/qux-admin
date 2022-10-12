import { Box, Button, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';
// import useUpdateModal from '@store/useUpdateModal';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { UserInfoProps } from 'types/typing';

const PersonalInfo: FC<{ data?: UserInfoProps }> = ({ data }) => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  // const { setTitleAndContent, setVisible } = useUpdateModal((e) => ({
  //   setTitleAndContent: e.setTitleAndContent,
  //   setVisible: e.setVisible,
  // }));
  const { control } = useFormContext();

  return (
    <Box bg="gray.600" w="540px" h="865px" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="19rem">
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Name
          </Text>
          <FormContainer label="First Name">
            <Controller
              control={control}
              name="firstname"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.firstname} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Last Name">
            <Controller
              control={control}
              name="lastname"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.lastname} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <Box mb="30px">
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
              Contact Information
            </Text>
          </Box>
          <FormContainer label="Email">
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.email} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Phone">
            <Controller
              control={control}
              name="contact_number"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.contact_number} onChange={onChange} onBlur={onBlur} />
              )}
            />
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
            // onClick={(): void => {
            //   setTitleAndContent(`Update user Info`, `Are you sure you want to update the user's information`);
            //   setVisible(true);
            // }}
            type="submit"
          >
            Update Portal
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default PersonalInfo;
