/* eslint-disable @typescript-eslint/no-explicit-any */
import { SearchIcon } from '@chakra-ui/icons';
import { Box, Button, Flex, Image, Input, InputGroup, InputLeftElement, Select, Text } from '@chakra-ui/react';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import moment from 'moment';
import { FC, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';

type TableControllerProps = {
  name: string;
  currentPage?: number;
  lastPage?: number;
  onPrev?: () => void;
  onNext?: () => void;
  onLastPage?: () => void;
  onFirstPage?: () => void;
  refetch?: any;
  selectOptions?: {
    key: string;
    name: string;
  }[];
  selectOptions1?: {
    key: string;
    name: string;
  }[];
  filterOptions1?: {
    key: string;
    name: string;
  }[];
  banUrl?: string;
  deleteUrl?: string;
  unbanUrl?: string;
  updateUrl?: string;
  exportUrl?: string;
  setFilterType0?: any;
  setFilterType1?: any;
  setFilterType2?: any;
  filterType0?: any;
  filterType1?: any;
  filterType2?: any;
  dateFilter?: any;
  setDateFilter?: any;
};

const TableController: FC<TableControllerProps> = ({
  name,
  currentPage,
  lastPage,
  selectOptions,
  selectOptions1,
  filterOptions1,
  onNext,
  onPrev,
  onLastPage,
  onFirstPage,
  refetch,
  deleteUrl,
  banUrl,
  unbanUrl,
  updateUrl,
  exportUrl,
  setFilterType0,
  setFilterType1,
  setFilterType2,
  filterType0,
  filterType1,
  filterType2,
  setDateFilter,
}) => {
  const setSearchText = useSearch((state) => state.setSearchText);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const [ids, setIds] = useIdsList((e) => [e.ids, e.setIds]);
  const [optionStatus, setOptionStatus] = useState('Approved');

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const datePickerOnChange = (dates): void => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);

    setDateFilter({
      start_date: start ? moment(start).format('YYYY-MM-DD') : '',
      end_date: end ? moment(end).format('YYYY-MM-DD') : '',
    });
  };

  const singleDatePickerOnChange = (date): void => {
    setStartDate(date);

    setDateFilter({
      start_date: date ? moment(date).format('YYYY-MM-DD') : '',
      end_date: '',
    });
  };

  const [bulkValue, setBulkValue] = useState('');
  // const [filterType0, setFilterType0] = useState('');
  // const [filterType1, setFilterType1] = useState('');

  const { mutate: bulkDeleteMutation } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/${deleteUrl}`, variable, options),
    {
      onSuccess: () => {
        toast('Successfully deleted');
        name === 'All Users' && setCurrentNav('all-users');
        name === 'All Portals' && setCurrentNav('all-portals');
        name === 'All ACH' && setCurrentNav('all-ach');
        refetch();
        setIds([]);
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const { mutate: clearAllRedisWallet } = useMutation(
    () => axios.post(`${STAGING_URL}/admin/users/clear/all-redis-wallet`, {}, options),
    {
      onSuccess: ({ data }) => {
        toast(`${data.status.message}`);
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const { mutate: bulkBanMutation } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/${banUrl}`, variable, options),
    {
      onSuccess: () => {
        toast('Successfully ban');
        name === 'All Users' && setCurrentNav('banned-box');
        name === 'All Portals' && setCurrentNav('banned-portals');
        setIds([]);
        refetch();
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const { mutate: bulkUnbanMutation } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/${unbanUrl}`, variable, options),
    {
      onSuccess: () => {
        toast('Successfully Unban');
        name === 'Ban Users' && setCurrentNav('all-users');
        name === 'Banned Portals' && setCurrentNav('all-portals');
        setIds([]);
        refetch();
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const { mutate: bulkUpdateMutation } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/${updateUrl}`, variable, options),
    {
      onSuccess: () => {
        toast('Successful update the selected data');
        // name === 'All Token Transactions' && setCurrentNav('all-token-transactions');
        // name === 'All Token Transactions' && setCurrentNav('all-token-transactions');
        refetch();
        setTimeout(() => {
          refetch();
        }, 1000);

        setIds([]);
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  // const { mutate: exportMutation } = useMutation(
  //   () =>
  //     axios.get(
  // `${STAGING_URL}/${exportUrl}?recurring_type=${filterType0}&paid_recurring=${filterType1}&start_date=${moment(
  //   startDate
  // ).format('YYYY-MM-DD')}&end_date=${moment(endDate).format('YYYY-MM-DD')}&ids=[${ids}]&type=${filterType2}`,
  //       {
  //         ...options,
  //         responseType: 'blob',
  //       }
  //     ),
  //   {
  //     onSuccess: (data) => {
  //       console.log(data);
  //       const url = window.URL.createObjectURL(data.data);
  //       const a = document.createElement('a');
  //       a.href = url;
  //       a.download = name;
  //       a.click();
  //       a.remove();
  //       toast('Successful exporting data');
  //     },
  //     onError: ({ response }: any) => {
  //       toast(response?.data?.message, { status: 'error' });
  //     },
  //   }
  // );

  const { mutate: exportMutation, isLoading: isLoading } = useMutation(
    () =>
      axios.get(
        `${STAGING_URL}/${exportUrl}?from_webstore=1&recurring_type=${filterType0}&paid_recurring=${filterType1}&start_date=${moment(
          startDate
        ).format('YYYY-MM-DD')}&end_date=${moment(endDate).format('YYYY-MM-DD')}&ids=[${ids}]&type=${filterType2}`,
        options
      ),
    {
      onSuccess: (data) => {
        toast('Exporting data, please wait!');
        window.open(data.data?.data?.url, '_blank');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const { mutate: bulkUpdateOrderTestData } = useMutation(
    () => axios.post(`${STAGING_URL}/admin/orders/test-data`, { ids: ids }, options),
    {
      onSuccess: () => {
        toast('Successful update to test data the selected ids');
        setTimeout(() => {
          refetch();
        }, 500);
        setIds([]);
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const bulkActionButton = (): void => {
    if (name === 'All Users') {
      bulkValue === 'delete' && bulkDeleteMutation({ user_ids: ids } as any);
      bulkValue === 'ban_users' && bulkBanMutation({ user_ids: ids } as any);
    }
    if (name === 'Banned Users') {
      bulkValue === 'delete' && bulkDeleteMutation({ user_ids: ids } as any);
      bulkValue === 'unban' && bulkUnbanMutation({ user_ids: ids } as any);
    }
    if (name === 'All Portals') {
      bulkValue === 'delete' && bulkDeleteMutation({ portal_ids: ids } as any);
      bulkValue === 'ban_users' && bulkBanMutation({ portal_ids: ids } as any);
    }
    if (name === 'Banned Portals') {
      bulkValue === 'delete' && bulkDeleteMutation({ portal_ids: ids } as any);
      bulkValue === 'unban' && bulkUnbanMutation({ portal_ids: ids } as any);
    }

    if (name === 'All Stores' || name === 'Reported Stores') {
      bulkValue === 'delete' && bulkDeleteMutation({ store_ids: ids } as any);
      bulkValue === 'ban_users' && bulkBanMutation({ store_ids: ids } as any);
    }

    if (name === 'Banned Stores') {
      bulkValue === 'delete' && bulkDeleteMutation({ store_ids: ids } as any);
      bulkValue === 'unban' && bulkUnbanMutation({ store_ids: ids } as any);
    }

    if (name === 'All Ads' || name === 'Reported Ads') {
      bulkValue === 'delete' && bulkDeleteMutation({ advertiser_ids: ids } as any);
      bulkValue === 'ban_users' && bulkBanMutation({ advertiser_ids: ids } as any);
    }

    if (name === 'Banned Ads') {
      bulkValue === 'delete' && bulkDeleteMutation({ advertiser_ids: ids } as any);
      bulkValue === 'unban' && bulkUnbanMutation({ advertiser_ids: ids } as any);
    }

    if (name === 'All Token Transactions' || name === 'All ACH' || name === 'All SSN Info') {
      if (
        bulkValue === 'approve' ||
        bulkValue === 'approved' ||
        bulkValue === 'rejected' ||
        bulkValue === 'Approved' ||
        bulkValue === 'Test Order'
      ) {
        bulkUpdateMutation({ ids: ids, status: optionStatus } as any);
        refetch();
      }
      // bulkValue === 'approve' ||
      //   bulkValue === 'Approved' ||
      //   (bulkValue === 'Test Order' && );
    }

    if (name === 'All ACH') {
      bulkValue === 'delete' && bulkDeleteMutation({ ids: ids } as any);
    }
  };

  return (
    <>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        {name}
      </Text>
      <Box>
        <Flex mt="14px" justifyContent="space-between">
          <Flex>
            {name === 'Card Manager' && (
              <Button variant="add" onClick={(): void => setCurrentNav('add-gift-card')}>
                Add Gift Card
              </Button>
            )}

            {name != '' && (
              <>
                {name != 'Card Manager' &&
                name != 'HSA And Debit Card Manager' &&
                name != 'Logs' &&
                name != 'Remote Event' ? (
                  <>
                    <Box mr="3">
                      <InputGroup bg="#a3a3a3" borderRadius="10px" border="transparent">
                        <InputLeftElement pointerEvents="none">
                          <SearchIcon color="#FFFFFF" />
                        </InputLeftElement>
                        <Input
                          type="text"
                          placeholder="Search..."
                          color="#FFFFFF"
                          _placeholder={{
                            color: '#FFFFFF',
                          }}
                          fontSize="14px"
                          fontWeight="400"
                          lineHeight="16px"
                          onChange={(e): void => {
                            setSearchText(e.target.value);
                          }}
                        />
                      </InputGroup>
                    </Box>
                  </>
                ) : (
                  ''
                )}
                {name === 'All Token Transactions' && (
                  <>
                    <Box>
                      <Select
                        fontWeight={500}
                        fontSize="14px"
                        lineHeight="1rem"
                        placeholder="Filter by status"
                        bg="white"
                        color="black"
                        mr="3rem"
                        onChange={(e): void => setFilterType0(e.target.value)}
                      >
                        {selectOptions1?.map((option) => (
                          <>
                            <option value={option.key}>{option.name}</option>
                          </>
                        ))}
                      </Select>
                    </Box>
                  </>
                )}
                {name === 'All ACH' && (
                  <>
                    <Box>
                      <Select
                        fontWeight={500}
                        fontSize="14px"
                        lineHeight="1rem"
                        placeholder="Filter by status"
                        bg="white"
                        color="black"
                        mr="3rem"
                        onChange={(e): void => setFilterType1(e.target.value)}
                      >
                        {filterOptions1?.map((option) => (
                          <>
                            <option value={option.key}>{option.name}</option>
                          </>
                        ))}
                      </Select>
                    </Box>

                    <Box>
                      <Select
                        fontWeight={500}
                        fontSize="14px"
                        lineHeight="1rem"
                        placeholder="Filter by type"
                        bg="white"
                        color="black"
                        mr="3rem"
                        onChange={(e): void => setFilterType0(e.target.value)}
                      >
                        {selectOptions1?.map((option) => (
                          <>
                            <option value={option.key}>{option.name}</option>
                          </>
                        ))}
                      </Select>
                    </Box>
                  </>
                )}
                {name === 'Logs' && (
                  <>
                    <Box>
                      <DatePicker
                        selected={startDate}
                        onChange={singleDatePickerOnChange}
                        startDate={startDate}
                        maxDate={new Date()}
                        isClearable
                        placeholderText="Select dates"
                        className="css-1tgr2pe css-mwvbup"
                      />
                    </Box>
                  </>
                )}
                {name != 'All Orders' &&
                name != 'Card Manager' &&
                name != 'HSA And Debit Card Manager' &&
                name != 'Reported Products' &&
                name != 'All Orders from QuxBox' &&
                name != 'All Qux Products' &&
                !name.includes('All Affiliates Code') &&
                name != 'All DMCA' &&
                name != 'All Store Categories' &&
                name != 'All Biller Categories' &&
                name != 'All Image Banners' &&
                name != 'All Corporates' &&
                name != 'Referrals' &&
                name != 'All Affiliates' &&
                name != 'Logs' &&
                name != 'Viewers' &&
                name != 'Remote Event' &&
                name != 'All Billers' &&
                name != 'All Stream' ? (
                  <>
                    <Box>
                      <Select
                        fontWeight={500}
                        fontSize="14px"
                        lineHeight="1rem"
                        placeholder="Bulk Actions"
                        bg="white"
                        color="black"
                        mr="3rem"
                        onChange={(e): void => {
                          setBulkValue(e.target.value);
                          setOptionStatus(e.target.value);
                        }}
                      >
                        {selectOptions?.map((option) => (
                          <>
                            <option value={option.key}>{option.name}</option>
                          </>
                        ))}
                      </Select>
                    </Box>
                    <Box mx="3">
                      <Button variant="simple" onClick={bulkActionButton}>
                        Apply
                      </Button>
                    </Box>
                  </>
                ) : (
                  <>
                    {name != 'Card Manager' &&
                    name != 'HSA And Debit Card Manager' &&
                    name != 'Reported Products' &&
                    name != 'All Orders from QuxBox' &&
                    name != 'All Qux Products' &&
                    !name.includes('All Affiliates Code') &&
                    name != 'All DMCA' &&
                    name != 'All Store Categories' &&
                    name != 'All Biller Categories' &&
                    name != 'All Corporates' &&
                    name != 'Referrals' &&
                    name != 'All Affiliates' &&
                    name != 'All Image Banners' &&
                    name != 'Logs' &&
                    name != 'Viewers' &&
                    name != 'Remote Event' &&
                    name != 'All Billers' &&
                    name != 'All Stream' ? (
                      <>
                        <Box>
                          <Select
                            fontWeight={500}
                            fontSize="14px"
                            lineHeight="1rem"
                            placeholder="Bulk Actions"
                            bg="white"
                            color="black"
                            mr="3rem"
                            onChange={(e): void => {
                              setBulkValue(e.target.value);
                              setOptionStatus(e.target.value);
                              bulkUpdateOrderTestData();
                            }}
                          >
                            {selectOptions1?.map((option) => (
                              <>
                                <option value={option.key}>{option.name}</option>
                              </>
                            ))}
                          </Select>
                        </Box>

                        <Box>
                          <Select
                            fontWeight={500}
                            fontSize="14px"
                            lineHeight="1rem"
                            placeholder="Filter by recurring type"
                            bg="white"
                            color="black"
                            mr="3rem"
                            onChange={(e): void => setFilterType0(e.target.value)}
                          >
                            {selectOptions?.map((option) => (
                              <>
                                <option value={option.key}>{option.name}</option>
                              </>
                            ))}
                          </Select>
                        </Box>
                        <Box>
                          <Select
                            fontWeight={500}
                            fontSize="14px"
                            lineHeight="1rem"
                            placeholder="Filter by payment status"
                            bg="white"
                            color="black"
                            mr="3rem"
                            onChange={(e): void => setFilterType1(e.target.value)}
                          >
                            {filterOptions1?.map((option) => (
                              <>
                                <option value={option.key}>{option.name}</option>
                              </>
                            ))}
                          </Select>
                        </Box>
                      </>
                    ) : (
                      ''
                    )}

                    {name === 'HSA And Debit Card Manager' ? (
                      <>
                        <Box>
                          <Select
                            fontWeight={500}
                            fontSize="14px"
                            lineHeight="1rem"
                            placeholder="Filter by card type"
                            bg="white"
                            color="black"
                            mr="3rem"
                            onChange={(e): void => setFilterType2(e.target.value)}
                          >
                            {filterOptions1?.map((option) => (
                              <>
                                <option value={option.key}>{option.name}</option>
                              </>
                            ))}
                          </Select>
                        </Box>
                      </>
                    ) : (
                      ''
                    )}

                    {name === 'Remote Event' ? (
                      <>
                        <Box>
                          <Select
                            fontWeight={500}
                            fontSize="14px"
                            lineHeight="1rem"
                            placeholder="Filter by box"
                            bg="white"
                            color="black"
                            mr="3rem"
                            onChange={(e): void => setFilterType2(e.target.value)}
                          >
                            {filterOptions1?.map((option) => (
                              <>
                                <option value={option.key}>{option.name}</option>
                              </>
                            ))}
                          </Select>
                        </Box>
                      </>
                    ) : (
                      ''
                    )}

                    {name != 'HSA And Debit Card Manager' &&
                    name != 'Reported Products' &&
                    name != 'All Orders from QuxBox' &&
                    name != 'All Qux Products' &&
                    !name.includes('All Affiliates Code') &&
                    name != 'All DMCA' &&
                    name != 'All Store Categories' &&
                    name != 'All Biller Categories' &&
                    name != 'All Image Banners' &&
                    name != 'All Corporates' &&
                    name != 'Referrals' &&
                    name != 'All Affiliates' &&
                    name != 'Logs' &&
                    name != 'Viewers' &&
                    name != 'Remote Event' &&
                    name != 'All Billers' &&
                    name != 'All Stream' ? (
                      <>
                        <Box>
                          <DatePicker
                            selected={startDate}
                            onChange={datePickerOnChange}
                            startDate={startDate}
                            endDate={endDate}
                            selectsRange
                            isClearable
                            placeholderText="Select dates"
                            className="css-1tgr2pe css-mwvbup"
                          />
                        </Box>
                      </>
                    ) : (
                      ''
                    )}
                  </>
                )}
              </>
            )}

            {name === 'All Users' && (
              <>
                <Button variant="add" onClick={(): void => setCurrentNav('add-new-user')}>
                  Add User
                </Button>{' '}
                &nbsp;
                <Button variant="add" onClick={(): void => clearAllRedisWallet()}>
                  Clear All Redis Wallet
                </Button>
              </>
            )}

            {name === 'All agreements' && (
              <Button variant="add" onClick={(): void => setCurrentNav('add-agreement')}>
                Add Agreement
              </Button>
            )}

            {name === 'HSA And Debit Card Manager' && (
              <Button variant="add" onClick={(): void => setCurrentNav('add-hsa-card')}>
                Add Card
              </Button>
            )}

            {name === 'All Store Categories' && (
              <Button variant="add" onClick={(): void => setCurrentNav('add-new-category')}>
                Add New Category
              </Button>
            )}

            {name === 'All Encrypted Page' && (
              <Button variant="add" onClick={(): void => setCurrentNav('add-wordpress-encrypted-page')}>
                Add New Encrypted Page
              </Button>
            )}

            {name === 'All Qux Products' && (
              <Button variant="add" onClick={(): void => setCurrentNav('add-new-product')}>
                Add Product
              </Button>
            )}

            {name === 'All Keys & Vaults' && (
              <Button variant="add" onClick={(): void => setCurrentNav('add-keys-and-vaults')}>
                Add Keys and Vaults
              </Button>
            )}

            {name === 'All Stream Achievement' && (
              <Button variant="add" onClick={(): void => setCurrentNav('add-stream-achievement')}>
                Add Stream Achievement
              </Button>
            )}

            {(name === 'All Orders' || name === 'Card Manager' || name === 'HSA And Debit Card Manager') && (
              <Button variant="add" onClick={(): void => exportMutation()} isLoading={isLoading}>
                Export
              </Button>
            )}
          </Flex>

          {lastPage !== 1 && (
            <Flex alignItems="center">
              <Button isDisabled={currentPage === 1} mr="12px" onClick={onFirstPage}>
                <Image src="/images/first_page.png" alt="polygon" h="15px" w="15px" />
              </Button>
              <Button isDisabled={currentPage === 1} mr="12px" onClick={onPrev}>
                <Image src="/images/previous.png" alt="polygon" h="15px" w="15px" />
              </Button>
              <Button variant="simple" fontSize="18px" mr="13px" onClick={onPrev}>
                {currentPage}
              </Button>
              <Text mr="12px" variant="simple" fontSize="18px">
                of {lastPage}
              </Text>
              <Button isDisabled={currentPage === lastPage} onClick={onNext}>
                <Image src="/images/next.png" alt="polygon" h="15px" w="15px" />
              </Button>
              <Button ml="10px" isDisabled={currentPage === lastPage} onClick={onLastPage}>
                <Image src="/images/last_page.png" alt="polygon" h="15px" w="15px" />
              </Button>
            </Flex>
          )}
        </Flex>
      </Box>
    </>
  );
};

export default TableController;
