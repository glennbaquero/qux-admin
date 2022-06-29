import { Box, Button, Flex, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/FormContainer/TextField';
import PageContainer from '@components/PageContainer';
import Image from 'next/image';
import { FC } from 'react';

const UnbanPortal: FC = () => (
  <PageContainer>
    <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
      Qux Portal
    </Text>
    <Flex>
      <Box bg="gray.600" w="630px" h="630px" mr="24px" borderRadius="10px">
        <Box m="30px">
          <Flex justifyContent="space-between" mb="40px">
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem">
              Portal Status
            </Text>
            <Text fontSize="14px" fontWeight={600} lineHeight="1rem">
              Edit
            </Text>
          </Flex>
          <Flex justifyContent="space-between" mb="30px">
            <Stack direction="column" spacing="3rem" mt="3">
              <Text>Status</Text>
            </Stack>
            <Stack direction="column" spacing="3rem" mt="3">
              <Text color="green.900">Active</Text>
            </Stack>
            <Stack direction="column" spacing="2rem">
              <Box>
                <Menu>
                  <MenuButton
                    as={Button}
                    color="black"
                    rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                  >
                    Change Status
                  </MenuButton>
                  <MenuList color="black">
                    <MenuItem>Active</MenuItem>
                    <MenuItem>Disable</MenuItem>
                  </MenuList>
                </Menu>
              </Box>
            </Stack>
          </Flex>
          <FormContainer label="Category">
            <TextField defaultValue="Podcast" type="text" fontWeight={700} />
          </FormContainer>
          <FormContainer label="Sub Category">
            <TextField defaultValue="Podcast" type="text" fontWeight={700} />
          </FormContainer>
          <FormContainer label="Ratings">
            <TextField type="text" fontWeight={700} />
          </FormContainer>
          <FormContainer label="Access Rights">
            <TextField type="text" fontWeight={700} />
          </FormContainer>
          <Flex alignSelf="center" mb="30px">
            <Text fontSize="14px" lineHeight="1rem" fontWeight={400} mt="1.5" d="flex" justifyContent="start" w="25%">
              No. of reports
            </Text>
            <Text>0</Text>
          </Flex>

          <Stack direction="row" justifyContent="flex-end" color="black" spacing="19px" mt="8rem">
            <Button borderRadius="5px" bg="#EB3B2D" color="white" px="2rem" _hover={{ bg: 'red' }}>
              Delete Portal
            </Button>
            <Button borderRadius="5px" px="2rem">
              Ban Portal
            </Button>
            <Button borderRadius="5px" px="2rem">
              Update Portal
            </Button>
          </Stack>
        </Box>
      </Box>
    </Flex>
  </PageContainer>
);

export default UnbanPortal;
