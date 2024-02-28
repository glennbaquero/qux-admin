import { Box, Button, Checkbox, Flex, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
import Reports from '@components/EditUser/Reports';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useBannedModal from '@store/useBannedModal';
import useById from '@store/useById';
import useDeleteModal from '@store/useDeleteModal';
import useNavigation from '@store/useNavigation';
import useUpdateModal from '@store/useUpdateModal';
import { accountStatus } from 'constants/mockData';
import Image from 'next/image';
import { FC, ReactElement, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { isEmpty } from 'lodash';

const MerchantStoreInfo: FC<{ data?: any }> = ({ data }) => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { control } = useFormContext();

  const [status, setStatus] = useState(data?.status);
  const [bonusEnabled] = useState(data?.bonus_enabled);
  const cancelUrl = (localStorage.getItem('storeNav') as any) ?? 'all-stores';

  const { setTitleAndContent, setVisible, setUrl, setNav } = useUpdateModal((e) => ({
    setTitleAndContent: e.setTitleAndContent,
    setVisible: e.setVisible,
    setUrl: e.setUrl,
    setNav: e.setNav,
  }));

  const { setDeleteVisible, setDeleteTitleAndContent, setDeleteUrl, setDeleteNav } = useDeleteModal((e) => ({
    setDeleteVisible: e.setVisible,
    setDeleteTitleAndContent: e.setTitleAndContent,
    setDeleteUrl: e.setUrl,
    setDeleteNav: e.setNav,
  }));

  const { setBanVisible, setBanTitleAndContent, setBannedUrl } = useBannedModal((e) => ({
    setBanVisible: e.setVisible,
    setBanTitleAndContent: e.setTitleAndContent,
    setBannedUrl: e.setUrl,
  }));

  const merchantId = useById((e) => e.id);

  return (
    <Box bg="gray.600" w="665px" h="631px" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Store Status
          </Text>
          <Controller
            control={control}
            name="status"
            rules={{ required: 'Status is required' }}
            render={({ field: {}, fieldState: { error } }): ReactElement => (
              <FormContainer label="Status" errorMessage={error?.message ?? ''}>
                <Menu>
                  <MenuButton
                    as={Button}
                    w="15.5rem"
                    variant="transparent"
                    rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                  >
                    {status ?? data?.status}
                  </MenuButton>
                  <MenuList color="black">
                    {accountStatus.map((type) => (
                      <>
                        <MenuItem _hover={{ bg: 'blue.200', color: 'white' }} onClick={(): void => setStatus(type)}>
                          {type}
                        </MenuItem>
                      </>
                    ))}
                  </MenuList>
                </Menu>
              </FormContainer>
            )}
          />

          <FormContainer label="Category">
            <TextField defaultValue={data?.category?.name ?? ''} type="text" isDisabled />
          </FormContainer>

          <FormContainer label="Sub Category">
            <TextField defaultValue={data?.sub_category?.name ?? ''} type="text" isDisabled />
          </FormContainer>

          <FormContainer label="Enabled Bonus">
            <Controller
              control={control}
              name="bonus_enabled"
              render={({ field: { onChange, value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox isChecked={value ?? bonusEnabled} value={value} onChange={onChange} colorScheme="green" />
                </Box>
              )}
            />
          </FormContainer>

          <Flex mb="27px">
            <Text variant="simple" alignSelf="center" w="126px" mr="10px">
              No. of Reports:
            </Text>
            <Text variant="simple" alignSelf="center" w="126px" ml="8px">
              0
            </Text>
          </Flex>
          <Reports data={[]} title="Merchant Reports" />
        </Box>

        <Stack direction="row" spacing="23px" justifyContent="flex-end">
          <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav(cancelUrl)}>
            Cancel
          </Button>
          <Button
            borderRadius="5px"
            variant="danger"
            onClick={(): void => {
              setDeleteVisible(true);
              setDeleteTitleAndContent(`Delete store`, `Are you sure you want to delete the Store?`);
              setDeleteUrl(`admin/store/${+merchantId}/destroy`);
              setDeleteNav('all-stores');
            }}
          >
            Delete Merchant
          </Button>
          <Button
            borderRadius="5px"
            variant="transparent"
            onClick={(): void => {
              setBanVisible(true);
              setBanTitleAndContent('Ban this store', 'Are you sure you want to ban this store?');
              setBannedUrl(`admin/store/${+merchantId}/ban`);
            }}
          >
            Ban Merchant
          </Button>
          <Button
            disabled={isEmpty(data)}
            borderRadius="5px"
            variant="success"
            onClick={(): void => {
              setTitleAndContent(
                `Update merchant's Info`,
                `Are you sure you want to update the merchant's information`
              );
              setVisible(true);
              setUrl(`admin/store/${merchantId}/update?status=${status}&enable_bonus=${bonusEnabled}`);
              setNav('all-stores');
            }}
          >
            Update Merchant
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default MerchantStoreInfo;
