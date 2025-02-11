import { Box, Table as ChakraTable, Flex, Link, TableContainer, Tbody, Td, Text, Thead, Tr } from '@chakra-ui/react';
import Logs from '@components/Logs';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import { FETCH_ORDER_ID } from 'constants/api';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import BillingAddressInfo from './BillingAddressInfo';
import CustomerInfo from './CustomerInfo';
import OrderInfo from './OrderInfo';

const EditOrder: FC = () => {
  const orderId = useById((e) => e.id);
  const { data } = useQuery(['orderId', orderId], FETCH_ORDER_ID, errorHandler);

  const methods = useForm();
  const [, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);
  const setOrderId = useById((e) => e.setId);

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        Reference #{data?.data?.reference_number}
      </Text>

      <FormProvider {...methods}>
        <Flex>
          <CustomerInfo data={data?.data} />
          <OrderInfo data={data?.data} />
          <BillingAddressInfo data={data?.data} />
        </Flex>
      </FormProvider>
      {data?.data?.giftcard_claims.length ? (
        <>
          <Box>
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
              Gift Cards
            </Text>

            <TableContainer bg="gray.600" mt="15px" h="calc(100vh - 300px)" overflowY="auto" className="custom-scroll">
              <ChakraTable variant="simple">
                <Thead>
                  <Tr>
                    <Td key="code" borderBottom="4px solid" borderColor="#575555" textAlign="center">
                      Code
                    </Td>
                    <Td key="product_purchase" borderBottom="4px solid" borderColor="#575555" textAlign="center">
                      Product
                    </Td>
                    <Td key="claimed_at" borderBottom="4px solid" borderColor="#575555" textAlign="center">
                      Redeem Date
                    </Td>
                    <Td key="claimed_at" borderBottom="4px solid" borderColor="#575555" textAlign="center">
                      Redeem By
                    </Td>
                    <Td key="claimed_at" borderBottom="4px solid" borderColor="#575555" textAlign="center">
                      Order Reference Number
                    </Td>
                  </Tr>
                </Thead>

                <Tbody border="none">
                  {data?.data?.giftcard_claims?.map((item, index) => {
                    return (
                      <Tr key={index}>
                        <Td border="none" key={index} textAlign="center">
                          {item?.code}
                        </Td>
                        <Td border="none" key={index} textAlign="center">
                          {item?.product}
                        </Td>
                        <Td border="none" key={index} textAlign="center">
                          {item?.redeem_date}
                        </Td>
                        <Td border="none" key={index} textAlign="center">
                          <Link
                            variant="underline"
                            href="#"
                            onClick={(): void => {
                              setCurrentNav('edit-user');
                              setOrderId(+item?.claimer_id);
                            }}
                          >
                            {item?.redeem_by}
                          </Link>
                        </Td>
                        <Td border="none" key={index} textAlign="center">
                          <Link
                            variant="underline"
                            href="#"
                            onClick={(): void => {
                              setCurrentNav('edit-order');
                              setOrderId(+item?.order_id);
                            }}
                          >
                            {item?.order_reference_number}
                          </Link>
                        </Td>
                      </Tr>
                    );
                  })}
                </Tbody>
              </ChakraTable>

              {data?.data?.giftcard_claims?.length ? (
                <></>
              ) : (
                <Box textAlign="center" my="15rem" color="gray.200">
                  No Current Data!
                </Box>
              )}
            </TableContainer>
          </Box>
        </>
      ) : (
        ''
      )}

      <Logs data={data?.data?.logs} />
    </PageContainer>
  );
};

export default EditOrder;
