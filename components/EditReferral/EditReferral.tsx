import { Box, Table as ChakraTable, Flex, Link, TableContainer, Tbody, Td, Text, Thead, Tr } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import { FETCH_ORDER_ID } from 'constants/api';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import ReferralInfo from './ReferralInfo';

const EditReferral: FC = () => {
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
          <ReferralInfo data={data?.data} />
        </Flex>
      </FormProvider>
      {data?.data?.referrals.length ? (
        <>
          <Box>
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
              Invited
            </Text>

            <TableContainer bg="gray.600" mt="15px" h="calc(100vh - 300px)" overflowY="auto" className="custom-scroll">
              <ChakraTable variant="simple">
                <Thead>
                  <Tr>
                    <Td key="code" borderBottom="4px solid" borderColor="#575555" textAlign="center">
                      Email
                    </Td>
                    <Td key="product_purchase" borderBottom="4px solid" borderColor="#575555" textAlign="center">
                      Registration Date
                    </Td>
                  </Tr>
                </Thead>

                <Tbody border="none">
                  {data?.data?.referrals?.map((item, index) => {
                    return (
                      <Tr key={index}>
                        <Td border="none" key={index} textAlign="center">
                          {item?.email}
                        </Td>
                        <Td border="none" key={index} textAlign="center">
                          {item?.created_at}
                        </Td>
                        <Td border="none" key={index} textAlign="center">
                          <Link
                            variant="underline"
                            href="#"
                            onClick={(): void => {
                              setCurrentNav('edit-user');
                              setOrderId(+item?.id);
                            }}
                          >
                            {item?.redeem_by}
                          </Link>
                        </Td>
                      </Tr>
                    );
                  })}
                </Tbody>
              </ChakraTable>

              {data?.data?.referrals?.length ? (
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
    </PageContainer>
  );
};

export default EditReferral;
