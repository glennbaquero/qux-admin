import { SearchIcon } from '@chakra-ui/icons';
import { Box, Button, Flex, Image, Input, InputGroup, InputLeftElement, Select, Text } from '@chakra-ui/react';
import { FC } from 'react';

type TableControllerProps = {
  name: string;
  currentPage?: number;
  lastPage?: number;
  onPrev?: () => void;
  onNext?: () => void;
};

const TableController: FC<TableControllerProps> = ({ name, currentPage, lastPage, onNext, onPrev }) => {
  return (
    <>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        {name}
      </Text>
      <Box>
        <Flex mt="14px" justifyContent="space-between">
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
              <Button variant="simple">Search user</Button>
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
              />
            </Box>
            <Box mx="3">
              <Button variant="simple">Apply</Button>
            </Box>
          </Flex>

          {currentPage !== 1 && (
            <Flex alignItems="center">
              <Button disabled mr="12px">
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
