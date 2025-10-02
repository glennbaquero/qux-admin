import { Box, Button, Flex, Stack } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FC, ReactElement, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const AddPersonalInfo: FC = () => {
  const { control, getValues } = useFormContext();

  const [generate, setGenerate] = useState('');

  const randomPassword = Math.random().toString(36).slice(2);

  return (
    <Stack m="30px" spacing="5em">
      <Box>
        <Controller
          control={control}
          rules={{ required: 'First Name should be entered' }}
          name="firstname"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="First Name" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="firstname"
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
          name="lastname"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Last Name" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="lastname"
                value={value ?? ''}
                onBlur={onBlur}
                textTransform="capitalize"
              />
            </FormContainer>
          )}
        />

        <Controller
          control={control}
          rules={{ required: 'E-mail is required' }}
          name="email"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Email" errorMessage={error?.message ?? ''}>
              <TextField onChange={onChange} name="email" value={value ?? ''} onBlur={onBlur} type="email" />
            </FormContainer>
          )}
        />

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
                      value={value ?? generate}
                      onBlur={onBlur}
                      type="password"
                      isPassword
                    />
                  </Box>
                  <Button
                    variant="transparent"
                    width="4.5rem"
                    ml="18px"
                    onClick={(): void => setGenerate(randomPassword)}
                  >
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
          name="password_confirmation"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Confirm Password" errorMessage={error?.message ?? ''}>
              <TextField value={value ?? generate} onChange={onChange} onBlur={onBlur} isPassword />
            </FormContainer>
          )}
        />
      </Box>
    </Stack>
  );
};

export default AddPersonalInfo;
