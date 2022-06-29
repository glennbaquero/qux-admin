import { Box, Button, Flex, Grid, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
import Reports from '@components/EditUser/Reports';
import FormContainer from '@components/FormContainer';
import TextField from '@components/FormContainer/TextField';
import useNavigation from '@store/useNavigation';
import useUpdateModal from '@store/useUpdateModal';
import { accountStatus, PORTAL_REPORTS_DATA } from 'constants/mockData';
import Image from 'next/image';
import { FC } from 'react';

const PortalInfo: FC = () => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { setTitleAndContent, setVisible } = useUpdateModal((e) => ({
    setTitleAndContent: e.setTitleAndContent,
    setVisible: e.setVisible,
  }));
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
            <Text variant="simple" color="green.900" alignSelf="center" w="126px">
              Active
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
                      <MenuItem _hover={{ bg: 'blue.200', color: 'white' }}>{type}</MenuItem>
                    </>
                  ))}
                </MenuList>
              </Menu>
            </Flex>
          </Grid>

          <FormContainer label="Category">
            <TextField defaultValue="Podcast" type="text" />
          </FormContainer>

          <FormContainer label="Sub Category">
            <TextField defaultValue="Podcast" type="text" />
          </FormContainer>

          <FormContainer label="Ratings">
            <TextField type="text" />
          </FormContainer>

          <FormContainer label="Access Rights">
            <TextField type="text" />
          </FormContainer>

          <Flex mb="27px">
            <Text variant="simple" alignSelf="center" w="126px" mr="10px">
              No. of Reports:
            </Text>
            <Text variant="simple" alignSelf="center" w="126px" ml="8px">
              0
            </Text>
          </Flex>
          <Reports data={PORTAL_REPORTS_DATA} title="Portal Reports" />
        </Box>

        <Stack direction="row" spacing="23px" justifyContent="flex-end">
          <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('all-portals')}>
            Cancel
          </Button>
          <Button borderRadius="5px" variant="danger">
            Delete Portal
          </Button>
          <Button borderRadius="5px" variant="transparent">
            Ban Portal
          </Button>
          <Button
            borderRadius="5px"
            variant="success"
            onClick={(): void => {
              setTitleAndContent(`Update portal's Info`, `Are you sure you want to update the portals's information`);
              setVisible(true);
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
