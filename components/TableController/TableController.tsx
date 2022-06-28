import { SearchIcon } from '@chakra-ui/icons';
import { Box, Button, Flex, Input, InputGroup, InputLeftElement, Select, Text } from '@chakra-ui/react';
import { capitalize } from 'lodash';
import Image from 'next/image';
import { FC } from 'react';

type TableControllerProps = {
  name: string;
};

const TableController: FC<TableControllerProps> = ({ name }) => {
  return (
    <>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        All {capitalize(name)}s
      </Text>
      <Box>
        <Flex mt="14px">
          <Flex>
            <Box>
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
                />
              </InputGroup>
            </Box>
            <Box mx="3">
              <Button variant="simple">Search {name}</Button>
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
              <Button variant="simple">Apply</Button>
            </Box>
          </Flex>
        </Flex>
      </Box>
    </>
  );
};

export default TableController;
