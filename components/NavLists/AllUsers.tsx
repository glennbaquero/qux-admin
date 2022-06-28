import { SearchIcon } from '@chakra-ui/icons';
import { Box, Button, Flex, Input, InputGroup, InputLeftElement, Select, Text } from '@chakra-ui/react';
import AdminTable from '@components/AdminTable';
import Image from 'next/image';
import { FC } from 'react';

export type DefaultData = {
  boxId: string;
  username: string;
  typeOfAccount: string;
  status: string;
};

const AllUsers: FC = () => {
  const tableRow = ['Box ID', 'Username', 'Type of Account', 'Status', 'Action'];
  const data = [
    {
      boxId: '0012-3456-789',
      username: 'jgalvez@guxtech.com',
      typeOfAccount: 'User',
      status: 'Active',
    },
  ];
  return (
    <>
      <Box mx="33px" w="100vw">
        <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
          All Users
        </Text>
        <Box>
          <Flex mt="14px">
            <Flex>
              <Box>
                <InputGroup>
                  <InputLeftElement pointerEvents="none">
                    <SearchIcon color="gray.300" />
                  </InputLeftElement>
                  <Input type="text" placeholder="Search..." color="white" />
                </InputGroup>
              </Box>
              <Box mx="3">
                <Button color="black">Search User</Button>
              </Box>
              <Box>
                <Select
                  icon={<Image src="/images/black-polygon.png" alt="dropdown" width="15px" height="13px" />}
                  fontWeight={500}
                  fontSize="14px"
                  lineHeight="1rem"
                  placeholder="Bulk Actions"
                  bg="white"
                  color="black"
                  mr="3rem"
                />
              </Box>
              <Box mx="3">
                <Button color="black">Apply</Button>
              </Box>
              <Button colorScheme="green" color="white">
                Add User
              </Button>
            </Flex>
          </Flex>
        </Box>
        <AdminTable tableRow={tableRow} data={data} />
      </Box>
    </>
  );
};

export default AllUsers;
