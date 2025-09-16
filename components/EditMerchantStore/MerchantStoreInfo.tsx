import {
  Box,
  Button,
  chakra,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  Image,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Stack,
  Switch,
  Text,
} from '@chakra-ui/react';
import Reports from '@components/EditUser/Reports';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useBannedModal from '@store/useBannedModal';
import useById from '@store/useById';
import useDeleteModal from '@store/useDeleteModal';
import useNavigation from '@store/useNavigation';
import { accountStatus } from 'constants/mockData';
// import Image from 'next/image';
import { FC, ReactElement, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const MerchantStoreInfo: FC<{ data?: any }> = ({ data }) => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { control, setValue, watch } = useFormContext();
  const avatar = watch('avatar');
  const backgroundImage = watch('background_image');

  const [status, setStatus] = useState(data?.status);
  const [bonusEnabled] = useState(data?.bonus_enabled);
  const cancelUrl = (localStorage.getItem('storeNav') as any) ?? 'all-stores';
  const fallbackImgSrc = 'https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg';
  const [showStore, setShowStore] = useState(data?.show_store);

  // const { setTitleAndContent, setVisible, setUrl, setNav } = useUpdateModal((e) => ({
  //   setTitleAndContent: e.setTitleAndContent,
  //   setVisible: e.setVisible,
  //   setUrl: e.setUrl,
  //   setNav: e.setNav,
  // }));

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
    <Box bg="gray.600" w="665px" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Store Status
          </Text>
          <Controller
            control={control}
            name="status"
            // rules={{ required: 'Status is required' }}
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

          <FormControl display="flex" alignItems="left">
            <FormLabel htmlFor="show_store" mb="0">
              Show Store
            </FormLabel>
            <Switch
              id="show_store"
              onChange={(): void => {
                setShowStore(!showStore);
                setValue('watchHide', !showStore);
              }}
              isChecked={showStore}
              size="lg"
            />
          </FormControl>

          <FormContainer label="Avatar">
            <chakra.input type="file" id="avatar" d="none" onChange={(e): void => setValue('avatar', e.target.files)} />
            <chakra.label htmlFor="avatar">
              <Flex>
                <Box
                  px={3}
                  py={1}
                  placeContent="center"
                  cursor="pointer"
                  bg="white"
                  color="black"
                  fontSize="14px"
                  transition="0.2s ease-in"
                  borderRadius="0.5rem"
                >
                  {(avatar && <Text ml={2}>{avatar[0]?.name}</Text>) ?? 'Upload avatar'}
                </Box>
              </Flex>
            </chakra.label>
          </FormContainer>
          <Image src={data?.avatar} width="100px" height="100px" fallbackSrc={fallbackImgSrc} />

          <FormContainer label="Background Image">
            <chakra.input
              type="file"
              id="background_image"
              d="none"
              onChange={(e): void => setValue('background_image', e.target.files)}
            />
            <chakra.label htmlFor="background_image">
              <Flex>
                <Box
                  px={3}
                  py={1}
                  placeContent="center"
                  cursor="pointer"
                  bg="white"
                  color="black"
                  fontSize="14px"
                  transition="0.2s ease-in"
                  borderRadius="0.5rem"
                >
                  {(backgroundImage && <Text ml={2}>{backgroundImage[0]?.name}</Text>) ?? 'Upload background image'}
                </Box>
              </Flex>
            </chakra.label>
          </FormContainer>
          <Image src={data?.background_image} width="100px" height="100px" fallbackSrc={fallbackImgSrc} />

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
          <Button type="button" borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav(cancelUrl)}>
            Cancel
          </Button>
          <Button
            borderRadius="5px"
            variant="danger"
            type="button"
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
            type="button"
            onClick={(): void => {
              setBanVisible(true);
              setBanTitleAndContent('Ban this store', 'Are you sure you want to ban this store?');
              setBannedUrl(`admin/store/${+merchantId}/ban`);
            }}
          >
            Ban Merchant
          </Button>
          <Button
            borderRadius="5px"
            variant="success"
            // onClick={(): void => {
            //   setTitleAndContent(`Update merchant Info`, `Are you sure you want to update the merchant's information`);
            //   setVisible(true);
            // }}
            type="submit"
          >
            Update Merchant
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default MerchantStoreInfo;
