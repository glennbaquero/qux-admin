import { Box, Flex, Image, Text } from '@chakra-ui/react';
import useUser from '@store/useUser';
import { FC } from 'react';

const Header: FC = () => {
  const user = useUser((e) => e.user);
  return (
    <Box bg="gray.600" pr="1.5rem">
      <Box h="119px">
        <Flex justifyContent="space-between" alignItems="center" h="119px">
          <Image alt="logo" src="/images/logo.png" h="56px" w="194px" cursor="pointer" />
          <Flex alignItems="center">
            <Text color="white" mr="9px" lineHeight="1rem" fontSize="18px" fontWeight="500">
              {`${user?.firstname} ${user?.lastname}`}
            </Text>
            <Box pos="relative" mr="15px">
              <Box
                bg="#109865"
                boxSize="1rem"
                border="2px solid #231F1F"
                borderRadius="50%"
                pos="absolute"
                right={-1.5}
                top={-1.5}
              ></Box>
              <Image src="/images/avatar.png" alt="avatar" w="59px" h="54px" borderRadius="10px" />
            </Box>
            <Image src="/images/chevron.png" alt="avatar" w="21px" h="12.35px" borderRadius="10px" mt="2rem" />
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
};

export default Header;
