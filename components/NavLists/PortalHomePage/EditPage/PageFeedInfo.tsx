import { Box, Stack, Text } from '@chakra-ui/react';
import { FETCH_PORTALPAGE_FEEDS } from 'constants/api';
import { FC } from 'react';
import ReactJson from 'react-json-view';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const PageFeedInfo: FC<{ pageId }> = ({ pageId }) => {
  const { data } = useQuery(['pageId', pageId], FETCH_PORTALPAGE_FEEDS, errorHandler);

  return (
    <Stack m="30px" spacing="5em">
      <Box>
        <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
          Feed
        </Text>
        <ReactJson src={data?.data?.list} theme="twilight" />
      </Box>
    </Stack>
  );
};

export default PageFeedInfo;
