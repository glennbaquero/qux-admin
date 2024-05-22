import { Box, Button, Flex, Link, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import PageContainer from '@components/PageContainer';
import TextField from '@components/TextField';
import useById from '@store/useById';
import axios from 'axios';
import { FETCH_SSN_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC, ReactElement, useState } from 'react';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import Select from 'react-select';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';

const EditSSNInfo: FC = () => {
  const ssnId = useById((e) => e.id);
  const { data } = useQuery(['ssnById', ssnId], FETCH_SSN_ID, errorHandler);
  // const { control } = useFormContext();

  const methods = useForm();
  const { handleSubmit } = methods;
  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/users/update-status/info/${data?.data?.id}`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
      },
      onError: () => {
        toast(`Failed to update `, { status: 'error' });
      },
    }
  );

  const statuses = [
    {
      label: 'Approve',
      id: 'approved',
    },
    {
      label: 'Reject',
      id: 'rejected',
    },
  ];

  const [isClearable] = useState(true);
  const [isSearchable] = useState(true);
  const [selectStatusValue] = useState();
  const [status, setStatus]: any = useState();

  const colourStyles = {
    menuList: (styles) => ({
      ...styles,
      background: 'black',
    }),
    option: (styles, { isFocused, isSelected }) => ({
      ...styles,
      background: isFocused ? 'black' : isSelected ? 'black' : undefined,
      zIndex: 1,
    }),
  };

  const onSubmit = async (): Promise<void> => {
    await mutate({
      status: status?.id,
    } as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        SSN Details
      </Text>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <Box>
              <Box bg="gray.600" w="100%" h="auto" mr="24px" p="2rem" mt="1rem" borderRadius="10px">
                <FormContainer label="Email">
                  <TextField
                    defaultValue={data?.data?.email ?? ''}
                    type="text"
                    isDisabled
                    canCopy
                    copyData={data?.data?.email}
                  />
                </FormContainer>

                <FormContainer label="First Name">
                  <TextField
                    defaultValue={data?.data?.first_name ?? ''}
                    type="text"
                    isDisabled
                    canCopy
                    copyData={data?.data?.first_name}
                  />
                </FormContainer>

                <FormContainer label="Last Name">
                  <TextField
                    defaultValue={data?.data?.last_name ?? ''}
                    type="text"
                    isDisabled
                    canCopy
                    copyData={data?.data?.last_name}
                  />
                </FormContainer>

                <FormContainer label="SSN">
                  <TextField
                    defaultValue={data?.data?.ssn ?? ''}
                    type="text"
                    isDisabled
                    canCopy
                    copyData={data?.data?.ssn}
                  />
                </FormContainer>

                <FormContainer label="Type">
                  <TextField
                    defaultValue={data?.data?.type ?? ''}
                    type="text"
                    isDisabled
                    canCopy
                    copyData={data?.data?.type}
                  />
                </FormContainer>

                {data?.data?.status === 'For Review' ? (
                  <>
                    <FormContainer label="Status">
                      <Controller
                        name="status"
                        render={({ field: {} }): ReactElement => (
                          <Select
                            styles={colourStyles}
                            className="basic-single"
                            isClearable={isClearable}
                            isSearchable={isSearchable}
                            defaultValue={selectStatusValue}
                            options={statuses}
                            onChange={setStatus}
                          />
                        )}
                      />
                    </FormContainer>
                  </>
                ) : (
                  <>
                    <FormContainer label="Status">
                      <TextField
                        defaultValue={data?.data?.status ?? ''}
                        type="text"
                        isDisabled
                        canCopy
                        copyData={data?.data?.status}
                      />
                    </FormContainer>
                  </>
                )}

                {data?.data?.status === 'For Review' ? (
                  <>
                    <Button
                      borderRadius="5px"
                      variant="success"
                      // onClick={(): void => {
                      //   setTitleAndContent(`Update user Info`, `Are you sure you want to update the user's information`);
                      //   setVisible(true);
                      // }}
                      type="submit"
                    >
                      Submit
                    </Button>
                  </>
                ) : (
                  ''
                )}
              </Box>
            </Box>

            <Box>
              {data?.data?.type == 'Corporate' ? (
                <>
                  <Box bg="gray.600" w="540px" h="auto" mb="2rem" mr="24px" borderRadius="10px">
                    <Stack m="30px">
                      {data?.data?.passport ? <Link href={data?.data?.passport}>View Passport</Link> : ''}
                      {data?.data?.driver_license ? (
                        <Link href={data?.data?.driver_license}>View Driver License</Link>
                      ) : (
                        ''
                      )}
                    </Stack>
                  </Box>
                </>
              ) : (
                ''
              )}
            </Box>
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default EditSSNInfo;
