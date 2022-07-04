import { Box, Button, Flex, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const AddPersonalInfo: FC = () => {
  const { control, getValues } = useFormContext();

  return (
    <Stack m="30px" spacing="5em">
      <Box>
        <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
          Name
        </Text>

        <Controller
          control={control}
          rules={{ required: 'First Name should be entered' }}
          name="firstName"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="First Name" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="firstName"
                value={value ?? ''}
                onBlur={onBlur}
                textTransform="capitalize"
              />
            </FormContainer>
          )}
        />

        <Controller
          control={control}
          rules={{ required: 'Last Name should be entered' }}
          name="lastName"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Last Name" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="lastName"
                value={value ?? ''}
                onBlur={onBlur}
                textTransform="capitalize"
              />
            </FormContainer>
          )}
        />

        <Box mb="30px">
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
            Contact Information
          </Text>
        </Box>

        <Controller
          control={control}
          rules={{ required: 'E-mail is required' }}
          name="email"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Email" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="email"
                value={value ?? ''}
                onBlur={onBlur}
                type="email"
                textTransform="capitalize"
              />
            </FormContainer>
          )}
        />

        <Controller
          control={control}
          rules={{ required: 'Phone no. is required' }}
          name="phone"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Phone" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="phone"
                value={value ?? ''}
                onBlur={onBlur}
                type="number"
                textTransform="capitalize"
                onKeyDown={(e): void => {
                  const invalidChars = ['+', '-', '.', 'e', 'E'];
                  if (invalidChars.includes(e.key)) {
                    e.preventDefault();
                  }
                }}
              />
            </FormContainer>
          )}
        />

        <Box mb="30px">
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
            Username
          </Text>
        </Box>

        <Controller
          control={control}
          rules={{ required: 'Username is required' }}
          name="username"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Username" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="username"
                value={value ?? ''}
                onBlur={onBlur}
                textTransform="capitalize"
              />
            </FormContainer>
          )}
        />

        <Box mb="30px">
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
            Password
          </Text>
        </Box>
        <Stack direction="row">
          <Controller
            control={control}
            rules={{ required: 'Password is required' }}
            name="password"
            render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
              <FormContainer label="Password" errorMessage={error?.message ?? ''}>
                <Flex>
                  <Box mt="3px">
                    <TextField
                      onChange={onChange}
                      name="password"
                      value={value ?? ''}
                      onBlur={onBlur}
                      type="password"
                      isPassword
                    />
                  </Box>
                  <Button variant="transparent" width="4.5rem" ml="18px">
                    Generate
                  </Button>
                </Flex>
              </FormContainer>
            )}
          />
        </Stack>
        <Controller
          control={control}
          rules={{
            required: 'Confirm Password is Required',
            validate: {
              passwordsMatch: (e): boolean | string => e === getValues().password || 'Passwords Must Match',
            },
          }}
          name="confirmPassword"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Confirm Password" errorMessage={error?.message ?? ''}>
              <TextField value={value ?? ''} onChange={onChange} onBlur={onBlur} isPassword />
            </FormContainer>
          )}
        />
      </Box>
    </Stack>
  );
};

export default AddPersonalInfo;
