import { Box, Button, Checkbox, Flex, Stack, Text } from '@chakra-ui/react';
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
        <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
          Name
        </Text>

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
              <TextField onChange={onChange} name="email" value={value ?? ''} onBlur={onBlur} type="email" />
            </FormContainer>
          )}
        />

        <Controller
          control={control}
          name="contact_number"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Phone" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="contact_number"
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
            Affiliate
          </Text>
        </Box>
        <Controller
          control={control}
          name="affiliates_code"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Code" errorMessage={error?.message ?? ''}>
              <TextField onChange={onChange} name="affiliates_code" value={value ?? ''} onBlur={onBlur} />
            </FormContainer>
          )}
        />
        <Controller
          control={control}
          name="affiliates_discount"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Discount" errorMessage={error?.message ?? ''}>
              <TextField onChange={onChange} name="affiliates_discount" value={value ?? ''} onBlur={onBlur} />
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

        <Box mb="30px">
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" w="25%" mt="0.5rem">
            Agreement
          </Text>
        </Box>

        <FormContainer label="Content Creator">
          <Controller
            control={control}
            name="content_creator_aggreement"
            render={({ field: { onChange, value } }): ReactElement => (
              <Box my="0.45rem">
                <Checkbox isChecked={value} value={value} onChange={onChange} colorScheme="green" />
              </Box>
            )}
          />
        </FormContainer>

        <FormContainer label="Merchant">
          <Controller
            control={control}
            name="merchant_aggreement"
            render={({ field: { onChange, value } }): ReactElement => (
              <Box my="0.45rem">
                <Checkbox isChecked={value} value={value} onChange={onChange} colorScheme="green" />
              </Box>
            )}
          />
        </FormContainer>

        <FormContainer label="Advertiser">
          <Controller
            control={control}
            name="advertiser_aggreement"
            render={({ field: { onChange, value } }): ReactElement => (
              <Box my="0.45rem">
                <Checkbox isChecked={value} value={value} onChange={onChange} colorScheme="green" />
              </Box>
            )}
          />
        </FormContainer>

        <FormContainer label="Purchaser">
          <Controller
            control={control}
            name="purchaser_aggreement"
            render={({ field: { onChange, value } }): ReactElement => (
              <Box my="0.45rem">
                <Checkbox isChecked={value} value={value} onChange={onChange} colorScheme="green" />
              </Box>
            )}
          />
        </FormContainer>

        <FormContainer label="Organization">
          <Controller
            control={control}
            name="organization_agreement"
            render={({ field: { onChange, value } }): ReactElement => (
              <Box my="0.45rem">
                <Checkbox isChecked={value} value={value} onChange={onChange} colorScheme="green" />
              </Box>
            )}
          />
        </FormContainer>
      </Box>
    </Stack>
  );
};

export default AddPersonalInfo;
