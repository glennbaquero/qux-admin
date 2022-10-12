import { SearchIcon } from '@chakra-ui/icons';
import { Box, Button, Flex, Image, Input, InputGroup, InputLeftElement, Select, Text } from '@chakra-ui/react';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FC, useState } from 'react';

type TableControllerProps = {
  name: string;
  currentPage?: number;
  lastPage?: number;
  onPrev?: () => void;
  onNext?: () => void;
};

const TableController: FC<TableControllerProps> = ({ name, currentPage, lastPage, onNext, onPrev }) => {
  const [searchText, setSearchText] = useSearch((state) => [state.searchText, state.setSearchText]);
  const [temp, setTemp] = useState(searchText ?? '');
  const setCurrentNav = useNavigation((e) => e.setPage);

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
                  onChange={(e): void => {
                    setSearchText(e.target.value);
                    setTemp(e.target.value);
                  }}
                />
              </InputGroup>
            </Box>
            <Box mx="3">
              <Button
                variant="simple"
                onClick={(): void => {
                  setSearchText(temp);
                }}
              >
                Search user
              </Button>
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
            {name === 'All Users' && (
              <Button variant="add" onClick={(): void => setCurrentNav('add-new-user')}>
                Add User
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
