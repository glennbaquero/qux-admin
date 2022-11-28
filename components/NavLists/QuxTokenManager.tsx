import { Grid, GridItem, Text } from '@chakra-ui/react';
import AreaCharts from '@components/Charts/AreaCharts';
import BarCharts from '@components/Charts/BarChart';
import PageContainer from '@components/PageContainer';
import useDayMonth from '@store/useDayMonth';
import {
  FETCH_OVERALL_AMOUNT_TOKEN_PURCHASED,
  FETCH_OVERALL_AMOUNT_TOKEN_PURCHASED_MADE,
  FETCH_TOKEN_BALANCE_PER_USER,
  FETCH_UNUSED_TOKEN,
} from 'constants/api';
import { FC } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const QuxTokenManager: FC = () => {
  const { val, filter } = useDayMonth((e) => ({
    val: e.value,
    filter: e.filter,
  }));

  const { data: tokenPurchased } = useQuery(
    ['overallAmountsOfTokenPurchased', filter],
    FETCH_OVERALL_AMOUNT_TOKEN_PURCHASED,
    errorHandler
  );
  const { data: tokenPurchasedMade } = useQuery(
    ['overallAmountsOfPurchasesMadeWithTokens', filter],
    FETCH_OVERALL_AMOUNT_TOKEN_PURCHASED_MADE,
    errorHandler
  );

  const { data: res } = useQuery(['unusedToken', filter], FETCH_UNUSED_TOKEN, errorHandler);

  const { data: tokenBalance } = useQuery(['tokenBalancePerUser', filter], FETCH_TOKEN_BALANCE_PER_USER, errorHandler);

  return (
    <>
      <PageContainer>
        <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
          Qux Token Manager
        </Text>

        <Grid templateColumns="repeat(2, 1fr)" gap={6}>
          <GridItem w="100%" h="auto">
            <BarCharts
              data={tokenPurchased}
              value={val}
              name="Token Purchased"
              label="overallAmountsOfTokenPurchased"
            />
          </GridItem>
          <GridItem w="100%" h="auto">
            <BarCharts
              data={tokenPurchasedMade}
              name="Token Purchased Made with Tokens"
              label="overallAmountsOfPurchasesMadeWithTokens"
              value={val}
            />
          </GridItem>

          <GridItem w="100%" h="auto">
            <AreaCharts data={tokenBalance?.tokenBalancePerUser} value={val} label="tokenBalancePerUser" />
          </GridItem>

          <GridItem w="100%" h="auto">
            <AreaCharts data={res?.unusedTokens} value={val} label="unusedTokens" />
          </GridItem>
        </Grid>
      </PageContainer>
    </>
  );
};

export default QuxTokenManager;
