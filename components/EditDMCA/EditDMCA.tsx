import { Flex, Text } from '@chakra-ui/react';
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
  const { mutate } = useMutation(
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
    const counter_notice_form = data?.counter_notice ?? {
      name: val.counter_notice_name ?? data?.counter_notice?.counter_notice_name,
      date: val.counter_notice_date ?? data?.counter_notice?.counter_notice_date,
      email: val.counter_notice_email ?? data?.counter_notice?.counter_notice_email,
      phone_number: val.counter_notice_phone_number ?? data?.counter_notice?.counter_notice_phone_number,
      address: val.counter_notice_address ?? data?.counter_notice?.counter_notice_address,
    };

    const counter_order_form = data?.court_order ?? {
      name: val.court_order_name ?? data?.court_order?.court_order_name,
      date: val.court_order_date ?? data?.court_order?.court_order_date,
      email: val.court_order_email ?? data?.court_order?.court_order_email,
      phone_number: val.court_order_phone_number ?? data?.court_order?.court_order_phone_number,
      address: val.court_order_address ?? data?.court_order?.court_order_address,
    };

    await mutate({
      case_status: val.case_status ?? data?.data?.case_status,
      portal_id: val.portal_id?.id ?? data?.data?.portal_id,
      note: val.note ?? data?.data?.note,
      name: val.name ?? data?.data?.name,
      email: val.email ?? data?.data?.email,
      phone_number: val.phone_number ?? data?.data?.phone_number,
      address: val.address ?? data?.data?.address,
      title_copyrighted_work: val.title_copyrighted_work ?? data?.data?.title_copyrighted_work,
      description_copyrighted_work: val.description_copyrighted_work ?? data?.data?.description_copyrighted_work,
      type_copyrighted_work: val.type_copyrighted_work ?? data?.data?.type_copyrighted_work,
      address_copyright_owner: val.address_copyright_owner ?? data?.data?.address_copyright_owner,
      retraction_reason: val.retraction_reason ?? data?.data?.retraction_reason,
      title_infringing_material: val.title_infringing_material ?? data?.data?.title_infringing_material,
      description_infringing_material:
        val.description_infringing_material ?? data?.data?.description_infringing_material,
      url_infringing_material: val.url_infringing_material ?? data?.data?.url_infringing_material,
      type_infringing_material: val.type_infringing_material ?? data?.data?.type_infringing_material,
      infringer_name: val.infringer_name ?? data?.data?.infringer_name,
      infringer_email: val.infringer_email ?? data?.data?.infringer_email,
      infringer_phone_number: val.infringer_phone_number ?? data?.data?.infringer_phone_number,
      infringer_address: val.infringer_address ?? data?.data?.infringer_address,
      counter_notice_name: val.counter_notice_name ?? data?.data?.counter_notice_name,
      counter_notice_email: val.counter_notice_email ?? data?.data?.counter_notice_email,
      counter_notice_phone_number: val.counter_notice_phone_number ?? data?.data?.counter_notice_phone_number,
      counter_notice_address: val.counter_notice_address ?? data?.data?.counter_notice_address,
      counter_notice_date: val.counter_notice_date ?? data?.data?.counter_notice_date,
      court_order_name: val.court_order_name ?? data?.data?.court_order_name,
      court_order_email: val.court_order_email ?? data?.data?.court_order_email,
      court_order_phone_number: val.court_order_phone_number ?? data?.data?.court_order_phone_number,
      court_order_address: val.court_order_address ?? data?.data?.court_order_address,
      court_order_date: val.court_order_date ?? data?.data?.court_order_date,
      url_copyrighted_work: val.url_copyrighted_work ?? data?.data?.url_copyrighted_work,
      name_copyright_owner: val.name_copyright_owner ?? data?.data?.name_copyright_owner,
      retraction_name: val.retraction_name ?? data?.data?.retraction?.name,
      retraction_date: val.retraction_date ?? data?.data?.retraction?.date,
      retraction_type: val.retraction_type ?? data?.data?.retraction?.retraction_type,
      alleged_infringer_counter_notice: counter_notice_form,
      court_order: counter_order_form,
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
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default EditDMCA;
