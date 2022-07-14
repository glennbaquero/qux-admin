import { Box, Flex, Stack, Text } from '@chakra-ui/react';
import { Reports } from 'constants/mockData';
import { FC } from 'react';

const Reports: FC<{ data: Reports[]; title: string }> = ({ data, title }) => {
  return (
    <Flex>
      <Text variant="simple" w="126px" mr="1rem">
        {title}
      </Text>
      <Box bg="white" w="266px" h="121px" px="9px" py="7px">
        {data.map((q) => (
          <>
            <Stack direction="row" spacing="3px" color="black" fontSize="12px" lineHeight="1rem" fontWeight={500}>
              <Text>{q.index}.</Text>
              <Text>{q.name} :</Text>
              <Text>{q.date}</Text>
            </Stack>
          </>
        ))}
      </Box>
    </Flex>
  );
};

export default Reports;
