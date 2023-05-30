import { Box, Button, Flex, Stack, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import { FETCH_ADS_ID } from 'constants/api';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import AdsInfo from './AdsInfo';
import AdsStatistic from './AdsStatistic';
import AdsStatusInfo from './AdsStatusInfo';

const EditAds: FC = () => {
  const adsId = useById((e) => e.id);
  const { data } = useQuery(['adsById', adsId], FETCH_ADS_ID, errorHandler);

  const methods = useForm();

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        Campaign
      </Text>

      <FormProvider {...methods}>
        <Flex>
          <Box>
            <AdsInfo data={data?.data.advertisement} />
            <Box bg="gray.600" w="665px" h="auto" mr="24px" p="2rem" mt="1rem" borderRadius="10px">
              <AdsStatistic
                data={data?.data.ads_view_statistic}
                statistic="ads_view_statistic"
                label="Ad views Statistic"
                stattype="ad_views"
                charttype="bar"
              />
              <AdsStatistic
                data={data?.data.ads_click_statistic}
                statistic="ads_click_statistic"
                label="Ad clicks Statistic"
                stattype="ad_clicks"
                charttype="line"
              />
              <AdsStatistic
                data={data?.data.portal_view_statistic}
                statistic="portal_view_statistic"
                label="Portal View Statistic"
                stattype="portal_views"
                charttype="line"
              />
              <AdsStatistic
                data={data?.data.product_sales_statistic}
                statistic="product_sales_statistic"
                label="Product Sales Statistic"
                stattype="product_sales"
                charttype="line"
              />
            </Box>
            <AdsStatusInfo data={data?.data.advertisement} />
          </Box>
          <Box bg="gray.600" w="442px" h="180px" borderRadius="10px">
            <Stack p="30px" direction="column" spacing="2rem">
              <Box>
                <Text fontSize="18px" fontWeight={600} lineHeight="1rem">
                  Suggested Change:
                </Text>
                <Text color="yellow.500" mt="18px" variant="simple">
                  Change ratings category to Explicit
                </Text>
              </Box>
              <Box d="flex" justifyContent="flex-end">
                <Button borderRadius="5px" variant="transparent">
                  Accept Change
                </Button>
              </Box>
            </Stack>
          </Box>
        </Flex>
      </FormProvider>
    </PageContainer>
  );
};

export default EditAds;
