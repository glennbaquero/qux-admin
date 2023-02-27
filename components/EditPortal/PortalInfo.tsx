import { Box, Button, Flex, Grid, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
import Reports from '@components/EditUser/Reports';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useBannedModal from '@store/useBannedModal';
import useById from '@store/useById';
import useDeleteModal from '@store/useDeleteModal';
import useNavigation from '@store/useNavigation';
import useUpdateModal from '@store/useUpdateModal';
import { FETCH_ACCESS_RIGHTS } from 'constants/api';
import { accountStatus } from 'constants/mockData';
import Image from 'next/image';
import { FC, useState } from 'react';
import { useQuery } from 'react-query';
import { PortalInfoProps } from 'types/typing';
import errorHandler from 'utils/errorHandler';

const PortalInfo: FC<{ data?: PortalInfoProps }> = ({ data }) => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { setTitleAndContent, setVisible, setUpdateNav } = useUpdateModal((e) => ({
    setTitleAndContent: e.setTitleAndContent,
    setVisible: e.setVisible,
    setUpdateNav: e.setNav,
  }));

  const { setBanVisible, setBanTitleAndContent, setBannedUrl } = useBannedModal((e) => ({
    setBanVisible: e.setVisible,
    setBanTitleAndContent: e.setTitleAndContent,
    setBannedUrl: e.setUrl,
  }));

  const { setDeleteVisible, setDeleteTitleAndContent, setDeleteUrl, setNav } = useDeleteModal((e) => ({
    setDeleteVisible: e.setVisible,
    setDeleteTitleAndContent: e.setTitleAndContent,
    setDeleteUrl: e.setUrl,
    setNav: e.setNav,
  }));

  const portalId = useById((e) => e.id);
  const setUrl = useUpdateModal((e) => e.setUrl);
  const [status, setStatus] = useState(data?.status || '');

  const { data: accessRights } = useQuery('accessRights', FETCH_ACCESS_RIGHTS, errorHandler);

  const defaultAccessRights = accessRights?.filter((q) => q.id === data?.access_right_id);

  return (
    <Box bg="gray.600" w="665px" h="788px" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="10rem">
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Portal Status
          </Text>
          <Grid mb="27px" templateColumns="repeat(4, 1fr)">
            <Text variant="simple" alignSelf="center" w="126px" mr="10px">
              Status
            </Text>
            <Text
              variant="simple"
              color={status === 'Active' ? 'green.900' : 'orange.400'}
              alignSelf="center"
              w="126px"
            >
              {status || data?.status}
            </Text>
            <Box />
            <Flex justifySelf="flex-end">
              <Menu>
                <MenuButton
                  as={Button}
                  variant="transparent"
                  rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                >
                  Change Status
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
            </Flex>
          </Grid>

          <FormContainer label="Category">
            <TextField defaultValue={data?.category?.name} type="text" isDisabled />
          </FormContainer>

          <FormContainer label="Sub Category">
            <TextField defaultValue={data?.sub_category?.name ?? ''} type="text" isDisabled />
          </FormContainer>

          <FormContainer label="Ratings">
            <TextField type="text" defaultValue={data?.rating_name ?? ''} isDisabled />
          </FormContainer>

          <FormContainer label="Access Rights">
            <TextField type="text" defaultValue={defaultAccessRights?.[0]?.name ?? ''} isDisabled />
          </FormContainer>

          <Flex mb="27px">
            <Text variant="simple" alignSelf="center" w="126px" mr="10px">
              No. of Reports:
            </Text>
            <Text variant="simple" alignSelf="center" w="126px" ml="8px">
              0
            </Text>
          </Flex>
          <Reports data={[]} title="Portal Reports" />
        </Box>

        <Stack direction="row" spacing="23px" justifyContent="flex-end">
          <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('all-portals')}>
            Cancel
          </Button>
          <Button
            borderRadius="5px"
            variant="danger"
            onClick={(): void => {
              setDeleteVisible(true);
              setDeleteTitleAndContent(`Delete portal`, `Are you sure you want to delete the Portal?`);
              setDeleteUrl(`admin/portal/${+portalId}/destroy`);
              setNav('all-portals');
            }}
          >
            Delete Portal
          </Button>
          <Button
            borderRadius="5px"
            variant="transparent"
            onClick={(): void => {
              setBanVisible(true);
              setBanTitleAndContent('Ban this portal', 'Are you sure you want to ban this portal?');
              setBannedUrl(`admin/portal/${+portalId}/ban`);
            }}
          >
            Ban Portal
          </Button>
          <Button
            borderRadius="5px"
            variant="success"
            onClick={(): void => {
              setTitleAndContent(`Update portal's Info`, `Are you sure you want to update the portals's information`);
              setVisible(true);
              setUrl(`admin/portal/${portalId}/update?status=${status}`);
              setUpdateNav('all-portals');
            }}
          >
            Update Portal
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default PortalInfo;
