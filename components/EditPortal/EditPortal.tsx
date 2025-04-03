import { Box, Button, Flex, Stack, Text } from '@chakra-ui/react';
import Logs from '@components/Logs';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import { FETCH_PORTALS_ID } from 'constants/api';
import { startCase } from 'lodash';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import PortalInfo from './PortalInfo';
import Viewer from './Viewer';

const EditPortal: FC = () => {
  const portalId = useById((e) => e.id);
  const { data } = useQuery(['portalById', portalId], FETCH_PORTALS_ID, errorHandler);

  const methods = useForm();

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        {startCase(data?.name)}
      </Text>

      <FormProvider {...methods}>
        <Flex>
          <PortalInfo data={data} />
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
                <Button borderRadius="5px" variant="transparent" type="submit">
                  Accept Change
                </Button>
              </Box>
            </Stack>
          </Box>
        </Flex>
      </FormProvider>
      <Viewer data={data} />
      <Logs data={data?.logs} />
    </PageContainer>
  );
};

export default EditPortal;
