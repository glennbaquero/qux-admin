/* eslint-disable @typescript-eslint/no-explicit-any */
import { SearchIcon } from '@chakra-ui/icons';
import { Box, Button, Flex, Image, Input, InputGroup, InputLeftElement, Select, Text } from '@chakra-ui/react';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC, useState } from 'react';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';

type TableControllerProps = {
  name: string;
  currentPage?: number;
  lastPage?: number;
  onPrev?: () => void;
  onNext?: () => void;
  selectOptions?: {
    key: string;
    name: string;
  }[];
  banUrl?: string;
  deleteUrl?: string;
  unbanUrl?: string;
  updateUrl?: string;
};

const TableController: FC<TableControllerProps> = ({
  name,
  currentPage,
  lastPage,
  selectOptions,
  onNext,
  onPrev,
  deleteUrl,
  banUrl,
  unbanUrl,
  updateUrl,
}) => {
  const setSearchText = useSearch((state) => state.setSearchText);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const [ids, setIds] = useIdsList((e) => [e.ids, e.setIds]);

  const [bulkValue, setBulkValue] = useState('');

  const { mutate: bulkDeleteMutation } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/${deleteUrl}`, variable, options),
    {
      onSuccess: () => {
        toast('Successfully deleted users');
        name === 'All Users' && setCurrentNav('all-users');
        name === 'All Portals' && setCurrentNav('all-portals');
        setIds([]);
      },
      onError: () => toast('Failed to delete users'),
    }
  );

  const { mutate: bulkBanMutation } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/${banUrl}`, variable, options),
    {
      onSuccess: () => {
        toast('Successfully ban users');
        name === 'All Users' && setCurrentNav('banned-box');
        name === 'All Portals' && setCurrentNav('banned-portals');
        setIds([]);
      },
      onError: () => toast('Failed to ban users'),
    }
  );

  const { mutate: bulkUnbanMutation } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/${unbanUrl}`, variable, options),
    {
      onSuccess: () => {
        toast('Successfully Unban users');
        name === 'Ban Users' && setCurrentNav('all-users');
        name === 'Banned Portals' && setCurrentNav('all-portals');
        setIds([]);
      },
      onError: () => toast('Failed to Unban users'),
    }
  );

  const { mutate: bulkUpdateMutation } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/${updateUrl}`, variable, options),
    {
      onSuccess: () => {
        toast('Successful update the selected data');
        name === 'All Withdraw' && setCurrentNav('all-withdraw');
        name === 'All Withdraw' && setCurrentNav('all-withdraw');
        setIds([]);
      },
      onError: () => toast('Failed to update data'),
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

    if (name === 'Banned Store') {
      bulkValue === 'delete' && bulkDeleteMutation({ store_ids: ids } as any);
      bulkValue === 'unban' && bulkUnbanMutation({ store_ids: ids } as any);
    }

    if (name === 'All Withdraw') {
      bulkValue === 'approve' && bulkUpdateMutation({ withdrawal_ids: ids } as any);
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
            {name != '' && (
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

                <Box>
                  <Select
                    fontWeight={500}
                    fontSize="14px"
                    lineHeight="1rem"
                    placeholder="Bulk Actions"
                    bg="white"
                    color="black"
                    mr="3rem"
                    onChange={(e): void => setBulkValue(e.target.value)}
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
            )}

            {name === 'All Users' && (
              <Button variant="add" onClick={(): void => setCurrentNav('add-new-user')}>
                Add User
              </Button>
            )}
            {name === 'All Qux Products' && (
              <Button variant="add" onClick={(): void => setCurrentNav('add-new-product')}>
                Add Product
              </Button>
            )}
          </Flex>

          {lastPage !== 1 && (
            <Flex alignItems="center">
              <Button isDisabled={currentPage === 1} mr="12px" onClick={onPrev}>
                <Image src="/images/polygon-black.png" alt="polygon" h="15px" w="15px" transform="rotate(180deg)" />
              </Button>
              <Button variant="simple" fontSize="18px" mr="13px" onClick={onPrev}>
                {currentPage}
              </Button>
              <Text mr="12px" variant="simple" fontSize="18px">
                of {lastPage}
              </Text>
              <Button isDisabled={currentPage === lastPage} onClick={onNext}>
                <Image src="/images/polygon-black.png" alt="polygon" h="15px" w="15px" />
              </Button>
            </Flex>
          )}
        </Flex>
      </Box>
    </>
  );
};

export default TableController;
