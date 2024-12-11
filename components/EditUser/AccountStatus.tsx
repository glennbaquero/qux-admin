import { Box, Button, Flex, FormControl, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import axios from 'axios';
import { FETCH_CABLESUBS_SELECTIONS } from 'constants/api';
import { accountStatus, boxStatus, newAccountType } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import Multiselect from 'multiselect-react-dropdown';
import Image from 'next/image';
import { FC, ReactElement, useEffect, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useQuery } from 'react-query';
import { UserInfoProps } from 'types/typing';
import Reports from './Reports';

import { options as API_OPTIONS } from 'constants/api';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';

const AccountStatus: FC<{ data?: UserInfoProps; skus?: any; setSKUS; setSubscriptionPlan; setOption }> = ({
  data,
  skus,
  setSKUS,
  setSubscriptionPlan,
  setOption,
}) => {
  const { control } = useFormContext();
  const fetchCableSubsData = useQuery('fetchData', FETCH_CABLESUBS_SELECTIONS);
  const [preSelectedValues, setPreSelectedValues]: any = useState();
  const [options, setOptions]: any = useState();

  const { mutate: sendSubscriptionConfirmEmail } = useMutation(
    (variable) =>
      axios.post(`${STAGING_URL}/admin/users/${data?.id}/resend-confirmed-notification`, variable, API_OPTIONS),
    {
      onSuccess: () => {
        toast('Successfully sent');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const { mutate: cancelSubscription } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/users/${data?.id}/cancel-subscription`, variable, API_OPTIONS),
    {
      onSuccess: () => {
        toast('Successfully cancelled');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const { mutate: resendSubscriptionToMware } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/users/${data?.id}/subscription/resend`, variable, API_OPTIONS),
    {
      onSuccess: () => {
        toast('Successfully sent');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const selectedProduct = (e): void => {
    setSKUS(e[0].skus);
    setOptions(e[0].options);
  };

  const onRemoveSelectedProduct = (): void => {
    setPreSelectedValues([]);
    setSKUS([]);
  };

  useEffect(() => {
    const defaultValue: any = [];
    skus?.forEach((sku) => {
      if (sku.default) {
        defaultValue.push(sku);
      }
    });
    setPreSelectedValues(defaultValue);
    setSubscriptionPlan(defaultValue);
  }, [skus]);

  return (
    <Box bg="gray.600" w="540px" h="auto" borderRadius="10px">
      <Box p="30px">
        <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="36px">
          Account Status
        </Text>
        <Stack direction="column" spacing="27px">
          <Stack direction="column" spacing="30px">
            <Controller
              control={control}
              name="status"
              render={({ field: { onChange, value } }): ReactElement => (
                <FormControl>
                  <Stack direction="row">
                    <Text variant="simple" alignSelf="center" w="126px" mr="12px">
                      Status
                    </Text>
                    <Text variant="simple" color="green.900" alignSelf="center" w="126px">
                      {value ?? data?.status}
                    </Text>

                    <Menu>
                      <MenuButton
                        as={Button}
                        variant="transparent"
                        rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                      >
                        Select Status
                      </MenuButton>
                      <MenuList color="black">
                        {accountStatus.map((type) => (
                          <>
                            <MenuItem
                              _hover={{ bg: 'blue.200', color: 'white' }}
                              value={type}
                              onClick={(): void => onChange(type)}
                            >
                              {type}
                            </MenuItem>
                          </>
                        ))}
                      </MenuList>
                    </Menu>
                  </Stack>
                </FormControl>
              )}
            />

            <Controller
              control={control}
              name="active_livestream"
              render={({ field: { value } }): ReactElement => (
                <FormControl>
                  <Stack direction="row">
                    <Text variant="simple" alignSelf="center" w="126px" mr="12px">
                      Livestream Status
                    </Text>
                    <Text
                      variant="simple"
                      color={data?.active_livestream === 'Active' ? 'green.900' : 'red.500'}
                      alignSelf="center"
                      w="126px"
                    >
                      {value ?? data?.active_livestream}
                    </Text>
                  </Stack>
                </FormControl>
              )}
            />

            <Controller
              control={control}
              name="livestream_key"
              render={({ field: { value } }): ReactElement => (
                <FormControl>
                  <Stack direction="row">
                    <Text variant="simple" alignSelf="center" w="126px" mr="12px">
                      Livestream Key
                    </Text>
                    <Text variant="simple" alignSelf="center" w="126px">
                      {value ?? data?.livestream_key}
                    </Text>
                  </Stack>
                </FormControl>
              )}
            />

            <Box mb="30px">
              <Text fontSize="18px" fontWeight={600} lineHeight="1rem" w="50%" mt="0.5rem">
                Box Information
              </Text>
            </Box>

            <FormContainer label="Box ID">
              <Controller
                control={control}
                name="box_id"
                render={({ field: { onChange, onBlur, value } }): ReactElement => (
                  <TextField type="text" value={value ?? data?.box_id} onChange={onChange} onBlur={onBlur} />
                )}
              />
            </FormContainer>

            <Controller
              control={control}
              name="box_status"
              render={({ field: { onChange, value } }): ReactElement => (
                <FormControl>
                  <Stack direction="row">
                    <Text variant="simple" alignSelf="center" w="126px" mr="12px">
                      Box Status
                    </Text>
                    <Text variant="simple" color="green.900" alignSelf="center" w="126px">
                      {value ?? data?.box_status}
                    </Text>

                    <Menu>
                      <MenuButton
                        as={Button}
                        variant="transparent"
                        rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                      >
                        Select Status
                      </MenuButton>
                      <MenuList color="black">
                        {boxStatus.map((status) => (
                          <>
                            <MenuItem
                              _hover={{ bg: 'blue.200', color: 'white' }}
                              value={status}
                              onClick={(): void => onChange(status)}
                            >
                              {status}
                            </MenuItem>
                          </>
                        ))}
                      </MenuList>
                    </Menu>
                  </Stack>
                </FormControl>
              )}
            />

            <Controller
              control={control}
              name="roles"
              render={({ field: { onChange } }): ReactElement => {
                return (
                  <FormContainer label="Type of Account">
                    <Multiselect
                      options={newAccountType}
                      style={{ color: 'black' }}
                      onSelect={onChange}
                      onRemove={onChange}
                      displayValue="name"
                      selectedValues={data?.type_of_account}
                    />
                  </FormContainer>
                );
              }}
            />
          </Stack>

          <Flex mt="27px">
            <Text variant="simple" alignSelf="center" w="126px">
              QUX Token Balance:
            </Text>
            <Flex>
              <Box ml="1rem">
                <Image src="/images/qux-token-icon.png" alt="token-icon" height="14px" width="14px" />
              </Box>
              <Text variant="simple" alignSelf="center" w="126px" fontWeight={600}>
                {data?.qux_token}
              </Text>
            </Flex>
          </Flex>
          <FormContainer label="Special Tokens">
            <Controller
              control={control}
              name="special_token"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="number" value={value ?? data?.special_token} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <Flex>
            <Text variant="simple" alignSelf="center" w="126px" mr="10px">
              No. of Reports:
            </Text>
            <Text variant="simple" alignSelf="center" w="126px" ml="8px">
              0
            </Text>
          </Flex>
          <Reports data={data?.reported_portals} title="Portal Reports" key="portal-reports" />
          <Reports data={data?.reported_products} title="Product Reports" key="product-reports" />

          <Flex>
            <Text variant="simple" alignSelf="center" w="126px" mr="10px">
              Subscription:
            </Text>
            {data?.subscription_details?.list ? (
              <>
                {!data.subscription_details.is_cancelled ? (
                  <>
                    <Text variant="simple" alignSelf="center" w="126px" ml="8px">
                      {data.subscription_details.list}
                    </Text>
                  </>
                ) : (
                  ''
                )}
              </>
            ) : (
              ''
            )}
          </Flex>

          <Controller
            control={control}
            name="subscription_product"
            render={({ field: {} }): ReactElement => {
              return (
                <FormContainer label="Update Product Subscription">
                  <Multiselect
                    options={fetchCableSubsData.data?.data?.products}
                    style={{ color: 'black' }}
                    onSelect={selectedProduct}
                    onRemove={onRemoveSelectedProduct}
                    displayValue="name"
                    selectionLimit={1}
                  />
                </FormContainer>
              );
            }}
          />

          {skus?.length && preSelectedValues?.length ? (
            <>
              <Controller
                control={control}
                name="subscription_product_sku"
                render={({ field: {} }): ReactElement => {
                  return (
                    <FormContainer label="Select Subscription Plan">
                      <Multiselect
                        options={skus}
                        style={{ color: 'black' }}
                        onSelect={setSubscriptionPlan}
                        onRemove={setSubscriptionPlan}
                        displayValue="name"
                        selectedValues={preSelectedValues}
                        disablePreSelectedValues
                      />
                    </FormContainer>
                  );
                }}
              />
              <Controller
                control={control}
                name="subscription_product_sku_options"
                render={({ field: {} }): ReactElement => {
                  return (
                    <FormContainer label="Select Subscription Plan Option">
                      <Multiselect
                        options={options}
                        style={{ color: 'black' }}
                        onSelect={setOption}
                        onRemove={setOption}
                        displayValue="name"
                        selectionLimit={1}
                      />
                    </FormContainer>
                  );
                }}
              />
            </>
          ) : (
            ''
          )}
          {data?.subscription_details?.list ? (
            <>
              {!data.subscription_details.is_cancelled ? (
                <>
                  <Button
                    borderRadius="5px"
                    variant="solid"
                    textColor="black"
                    type="button"
                    w="45%"
                    onClick={(): any => resendSubscriptionToMware() as any}
                  >
                    Resend to MWare
                  </Button>

                  <Button
                    borderRadius="5px"
                    variant="solid"
                    textColor="black"
                    type="button"
                    w="45%"
                    onClick={(): any => cancelSubscription() as any}
                  >
                    Cancel Subscription
                  </Button>
                </>
              ) : (
                <></>
              )}

              <Button
                type="button"
                borderRadius="5px"
                variant="transparent"
                w="45%"
                onClick={(): void => sendSubscriptionConfirmEmail({ id: data.id } as any)}
              >
                Resend Subscription Email
              </Button>
            </>
          ) : (
            ''
          )}
        </Stack>
      </Box>
    </Box>
  );
};

export default AccountStatus;
