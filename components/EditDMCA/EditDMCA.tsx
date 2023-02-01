import { Flex, Text } from '@chakra-ui/react';
import UpdateModal from '@components/Modals/UpdateModal';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_DMCA_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import DMCAInfo from './DMCAInfo';
import InfringementInfo from './InfringementInfo';

const EditDMCA: FC = () => {
  const dmcaId = useById((e) => e.id);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const { data } = useQuery(['dmcaById', dmcaId], FETCH_DMCA_ID, errorHandler);
  const { mutate, isLoading } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/dmca/${dmcaId}/update-case`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('all-dmca');
      },
      onError: () => {
        toast(`Failed to update DMCA `, { status: 'error' });
      },
    }
  );

  const methods = useForm();

  const { handleSubmit } = methods;

  const onSubmit = async (val): Promise<void> => {
    await mutate({
      case_status: val.case_status ?? data?.data?.case_status,
      portal_id: val.portal_id.id ?? data?.data?.portal_id,
      note: val.note.id ?? data?.data?.note,
    } as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        Case No: {`${data?.data?.id}`}
      </Text>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <DMCAInfo data={data?.data} />
            <InfringementInfo data={data?.data} />
            <UpdateModal loading={isLoading} />
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default EditDMCA;
