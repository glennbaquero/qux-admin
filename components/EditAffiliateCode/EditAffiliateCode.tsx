import { Box, Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import { FETCH_AFFILIATE_CODE } from 'constants/api';
import { FC } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import AffiliateCodeOrder from './AffiliateCodeOrder';

const EditAffiliateCode: FC = () => {
  const code = useById((e) => e.id);
  const { data } = useQuery(['code', code], FETCH_AFFILIATE_CODE, errorHandler);

  return (
    <PageContainer>
      <Flex>
        <Box w="50%" h="auto" mr="24px" borderRadius="10px">
          <Flex>
            <Text fontSize="24px" align="center" mt="29px" mr="30px">
              {data?.data?.user} - {data?.data?.code}
            </Text>
          </Flex>
        </Box>
      </Flex>

      <Flex>
        <Box w="50%" h="auto" mr="24px" borderRadius="10px">
          <Flex>
            <Text fontSize="24px" align="center" mt="29px" mb="30px" mr="30px">
              {data?.data?.visitor_count}
              <Text fontSize="10px">Visitor</Text>
            </Text>
            <Text fontSize="24px" align="center" mt="29px" mb="30px" mr="30px">
              {data?.data?.purchase_count}
              <Text fontSize="10px">Customers</Text>
            </Text>
            <Text fontSize="24px" align="center" mt="29px" mb="30px">
              {data?.data?.conversion}%<Text fontSize="10px">Conversion</Text>
            </Text>
          </Flex>
        </Box>
        <Box w="50%" h="auto" mr="24px" borderRadius="10px">
          <Flex>
            <Text fontSize="24px" align="center" mt="29px" mb="30px" mr="30px">
              ${data?.data?.revenue}
              <Text fontSize="10px">Revenue</Text>
            </Text>
            <Text fontSize="24px" align="center" mt="29px" mb="30px" mr="30px">
              ${data?.data?.gross}
              <Text fontSize="10px">Gross</Text>
            </Text>
            <Text fontSize="24px" align="center" mt="29px" mb="30px">
              ${data?.data?.net}
              <Text fontSize="10px">Net</Text>
            </Text>
          </Flex>
        </Box>
      </Flex>
      <AffiliateCodeOrder data={data?.data} />
      {/* <FormProvider > */}
      <form>
        <Flex>
          {/* <SKUInfo data={data?.data} /> */}
          {/* <ImageInfo data={data?.data} /> */}
          {/* <Box d="flex" justifyContent="flex-end">
            <Button borderRadius="5px" variant="transparent" type="submit">
              Accept Change
            </Button>
          </Box> */}
        </Flex>
      </form>
      {/* </FormProvider> */}
    </PageContainer>
  );
};

export default EditAffiliateCode;
