import { Box, Stack, Text } from '@chakra-ui/react';
import { startCase } from 'lodash';
import { FC } from 'react';

const InlineText: FC<{ label: string; value: string }> = ({ label, value }) => (
  <Stack spacing="1rem" direction="row">
    <Text fontSize="18px" lineHeight="1rem" mb="40px" w="150px">
      {label}:
    </Text>
    <Text fontSize="18px" lineHeight="1rem" mb="40px" color="green.100">
      {value}
    </Text>
  </Stack>
);

const AdsInfo: FC<{ data: any }> = ({ data }) => (
  <Box bg="gray.600" w="665px" h="631px" mr="24px" p="2rem" borderRadius="10px">
    <Box>
      <Text fontSize="18px" lineHeight="1rem" mb="40px">
        Campaign Name: {startCase(data?.name)}
      </Text>
      <Text fontSize="18px" lineHeight="1rem" mb="40px">
        Campaign Id: {data?.campaign_id}
      </Text>

      <Text fontSize="18px" fontWeight={600} lineHeight="1rem" my="40px">
        Campaign Stastistics
      </Text>

      <InlineText label="Ad Views" value={data?.ad_views} />
      <InlineText label="Ad Clicks" value={data?.ad_clicks} />
      <InlineText label="Portal Views" value={data?.portal_views} />
      <InlineText label="Product Sales" value={data?.product_sales} />

      <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
        Campaign Links
      </Text>

      <InlineText label="Ad link" value={data?.ad_link} />
      <InlineText label="Product link" value={data?.product_link} />
    </Box>
  </Box>
);

export default AdsInfo;
