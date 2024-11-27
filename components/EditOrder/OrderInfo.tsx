import { CopyIcon } from '@chakra-ui/icons';
import { Box, Button, Link, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { options } from 'constants/api';
import { orderStatus, ssOrderStatus } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import { startCase } from 'lodash';
import Image from 'next/image';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';

const OrderInfo: FC<{ data?: any }> = ({ data }) => {
  const { control } = useFormContext();
  const { mutate: updateStatus } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/orders/${data?.id}/update-status`, variable, options),
    {
      onSuccess: () => {
        toast('Successful status update!');
      },
      onError: () => toast('Failed to update data', { status: 'error' }),
    }
  );

  const { mutate: updateShipStationStatus } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/orders/${data?.id}/update-ss-status`, variable, options),
    {
      onSuccess: () => {
        toast('Successful status update!');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const [, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);
  const setOrderId = useById((e) => e.setId);
  return (
    <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Order Info
          </Text>
          <FormContainer label="Status">
            <Controller
              control={control}
              // rules={{ required: 'Case Status is required' }}
              name="status"
              render={({ field: { onChange, value } }): ReactElement => (
                <Menu>
                  <MenuButton
                    as={Button}
                    w="250px"
                    variant="transparent"
                    textAlign="left"
                    rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                  >
                    {!value ? startCase(data?.status) : startCase(value)}
                  </MenuButton>
                  {data?.status !== 'cancelled' || data?.status !== 'completed' ? (
                    <MenuList color="black" textAlign="left">
                      {orderStatus.map((status) => (
                        <>
                          <MenuItem
                            _hover={{ bg: 'blue.200', color: 'white' }}
                            onClick={(): void => {
                              onChange(status);
                              updateStatus({ status: startCase(status) } as any);
                            }}
                          >
                            {startCase(status)}
                          </MenuItem>
                        </>
                      ))}
                    </MenuList>
                  ) : null}
                </Menu>
              )}
            />
          </FormContainer>

          {data?.shipstation_order_id ? (
            <>
              <FormContainer label="ShipStation Order Status">
                <Controller
                  control={control}
                  // rules={{ required: 'Case Status is required' }}
                  name="shipstation_status"
                  render={({ field: { onChange, value } }): ReactElement => (
                    <Menu>
                      <MenuButton
                        as={Button}
                        w="250px"
                        variant="transparent"
                        textAlign="left"
                        rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                      >
                        {startCase(value)}
                      </MenuButton>
                      <MenuList color="black" textAlign="left">
                        {ssOrderStatus.map((status) => (
                          <>
                            <MenuItem
                              _hover={{ bg: 'blue.200', color: 'white' }}
                              onClick={(): void => {
                                onChange(status.key);
                                updateShipStationStatus({ status: status.key } as any);
                              }}
                            >
                              {startCase(status.name)}
                            </MenuItem>
                          </>
                        ))}
                      </MenuList>
                    </Menu>
                  )}
                />
              </FormContainer>
            </>
          ) : (
            ''
          )}

          <FormContainer label="Ordered Date">
            <TextField
              defaultValue={data?.created_at ?? ''}
              type="text"
              isDisabled
              canCopy
              copyData={data?.created_at}
            />
          </FormContainer>
          <FormContainer label="Payment Type">
            <TextField
              defaultValue={data?.payment_method ?? ''}
              type="text"
              isDisabled
              canCopy
              copyData={data?.payment_method}
            />
          </FormContainer>
          <FormContainer label="Auth Code">
            <TextField defaultValue={data?.auth_code ?? ''} type="text" isDisabled canCopy copyData={data?.auth_code} />
          </FormContainer>
          <FormContainer label="ShipStation Order ID">
            <TextField
              defaultValue={data?.shipstation_order_id ?? ''}
              type="text"
              isDisabled
              canCopy
              copyData={data?.shipstation_order_id}
            />
          </FormContainer>
          <FormContainer label="Bank name">
            <TextField defaultValue={data?.bank_name ?? ''} type="text" isDisabled canCopy copyData={data?.bank_name} />
          </FormContainer>
          <FormContainer label="Coupon">
            <TextField defaultValue={data?.coupon ?? ''} type="text" isDisabled canCopy copyData={data?.coupon} />
          </FormContainer>
          <FormContainer label="Coupon Discount">
            <TextField
              defaultValue={data?.coupon_discount ?? ''}
              type="text"
              isDisabled
              canCopy
              copyData={data?.coupon_discount}
            />
          </FormContainer>
          <FormContainer label="Total Amount">
            <TextField defaultValue={data?.amount ?? ''} type="text" isDisabled canCopy copyData={data?.amount} />
          </FormContainer>
        </Box>
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="10px">
            Order Item Info
          </Text>
          {data?.products.map((product) => {
            return (
              <>
                __________________________________________
                <Text fontSize="15px">
                  Store: {product.store}
                  <Button
                    variant="ghost"
                    colorScheme="black"
                    height="24px"
                    onClick={(): void => {
                      navigator.clipboard.writeText(product.store);
                    }}
                  >
                    <CopyIcon />
                  </Button>
                </Text>
                {data?.giftcard_code ? (
                  <>
                    <Text fontSize="15px">
                      Gift Card Code:
                      <Link
                        variant="underline"
                        href="#"
                        onClick={(): void => {
                          setCurrentNav('edit-order');
                          setOrderId(+data?.buyer_order_id);
                        }}
                      >
                        {data?.giftcard_code}
                      </Link>
                      <Button
                        variant="ghost"
                        colorScheme="black"
                        height="24px"
                        onClick={(): void => {
                          navigator.clipboard.writeText(data?.giftcard_code);
                        }}
                      >
                        <CopyIcon />
                      </Button>
                    </Text>
                  </>
                ) : (
                  ''
                )}
                <Text fontSize="15px">
                  Product: {product.product_name}
                  <Button
                    variant="ghost"
                    colorScheme="black"
                    height="24px"
                    onClick={(): void => {
                      navigator.clipboard.writeText(product.product_name);
                    }}
                  >
                    <CopyIcon />
                  </Button>
                </Text>
                <Text fontSize="15px">
                  SKU: {product.sku_model.name}
                  <Button
                    variant="ghost"
                    colorScheme="black"
                    height="24px"
                    onClick={(): void => {
                      navigator.clipboard.writeText(product.sku_model.name);
                    }}
                  >
                    <CopyIcon />
                  </Button>
                </Text>
                <Text fontSize="15px">Quantity: {product.quantity}</Text>
                <Text fontSize="15px">Amount: {product.amount}</Text>
                <Text fontSize="15px">Shipping Fee: {product.shipping_fee}</Text>
                <Text fontSize="15px">Tax: {product.tax_percentage}</Text>
                <Text fontSize="15px">
                  Qux Fee:{' '}
                  {data?.payment_method === 'AuthorizeNet' ||
                  data?.payment_method === 'ACH' ||
                  data?.payment_method === 'Revere Payments'
                    ? product.total_amount_with_qux_percentage
                    : 0}
                </Text>
                <Text fontSize="15px">
                  Total Amount:{' '}
                  {data?.payment_method === 'AuthorizeNet' ||
                  data?.payment_method === 'ACH' ||
                  data?.payment_method === 'Revere Payments'
                    ? product.total_amount_for_bank_and_card_account
                    : product.total_amount_without_qux_charge}
                </Text>
                __________________________________________
              </>
            );
          })}
        </Box>
      </Stack>
    </Box>
  );
};

export default OrderInfo;
