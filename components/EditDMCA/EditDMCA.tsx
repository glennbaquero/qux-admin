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
    const formData = new FormData();

    const counter_notice_form = {
      name: val.counter_notice_name ?? data?.data?.counter_notice?.name,
      date: val.counter_notice_date ?? data?.data?.counter_notice?.date,
      email: val.counter_notice_email ?? data?.data?.counter_notice?.email,
      phone_number: val.counter_notice_phone_number ?? data?.data?.counter_notice?.phone_number,
      address: val.counter_notice_address ?? data?.data?.counter_notice?.address,
      agreement_1: data?.data?.counter_notice?.agreement_1 ?? false,
      agreement_2: data?.data?.counter_notice?.agreement_2 ?? false,
      declaration_1: data?.data?.counter_notice?.declaration_1 ?? false,
      declaration_2: data?.data?.counter_notice?.declaration_2 ?? false,
      declaration_3: data?.data?.counter_notice?.declaration_3 ?? false,
    };

    const court_order_form = {
      name: val.court_order_name ?? data?.data?.court_order?.name,
      date: val.court_order_date ?? data?.data?.court_order?.date,
      email: val.court_order_email ?? data?.data?.court_order?.email,
      phone_number: val.court_order_phone_number ?? data?.data?.court_order?.phone_number,
      address: val.court_order_address ?? data?.data?.court_order?.address,
      declaration_1: data?.data?.court_order?.declaration_1 ?? false,
      declaration_2: data?.data?.court_order?.declaration_2 ?? false,
      declaration_3: data?.data?.court_order?.declaration_3 ?? false,
      declaration_4: data?.data?.court_order?.declaration_4 ?? false,
    };

    formData.append('case_status', val.case_status ?? data?.data?.case_status);
    formData.append('portal_id', val.portal_id?.id ?? data?.data?.portal_id);
    formData.append('note', val.note ?? data?.data?.note);
    formData.append('name', val.name ?? data?.data?.name);
    formData.append('email', val.email ?? data?.data?.email);
    formData.append('phone_number', val.phone_number ?? data?.data?.phone_number);
    formData.append('address', val.address ?? data?.data?.address);
    formData.append('title_copyrighted_work', val.title_copyrighted_work ?? data?.data?.title_copyrighted_work);
    formData.append(
      'description_copyrighted_work',
      val.description_copyrighted_work ?? data?.data?.description_copyrighted_work
    );
    formData.append('type_copyrighted_work', val.type_copyrighted_work ?? data?.data?.type_copyrighted_work);
    formData.append('address_copyright_owner', val.address_copyright_owner ?? data?.data?.address_copyright_owner);
    formData.append(
      'title_infringing_material',
      val.title_infringing_material ?? data?.data?.title_infringing_material
    );
    formData.append(
      'description_infringing_material',
      val.description_infringing_material ?? data?.data?.description_infringing_material
    );
    formData.append('url_infringing_material', val.url_infringing_material ?? data?.data?.url_infringing_material);
    formData.append('type_infringing_material', val.type_infringing_material ?? data?.data?.type_infringing_material);
    formData.append('infringer_name', val.infringer_name ?? data?.data?.infringer_name);
    formData.append('infringer_email', val.infringer_email ?? data?.data?.infringer_email);
    formData.append('infringer_phone_number', val.infringer_phone_number ?? data?.data?.infringer_phone_number);
    formData.append('infringer_address', val.infringer_address ?? data?.data?.infringer_address);
    formData.append('counter_notice_name', val.counter_notice_name ?? data?.data?.counter_notice_name);
    formData.append('counter_notice_email', val.counter_notice_email ?? data?.data?.counter_notice_email);
    formData.append(
      'counter_notice_phone_number',
      val.counter_notice_phone_number ?? data?.data?.counter_notice_phone_number
    );
    formData.append('counter_notice_address', val.counter_notice_address ?? data?.data?.counter_notice_address);
    formData.append('counter_notice_date', val.counter_notice_date ?? data?.data?.counter_notice_date);
    formData.append('court_order_name', val.court_order_name ?? data?.data?.court_order_name);
    formData.append('court_order_email', val.court_order_email ?? data?.data?.court_order_email);
    formData.append('court_order_phone_number', val.court_order_phone_number ?? data?.data?.court_order_phone_number);
    formData.append('court_order_address', val.court_order_address ?? data?.data?.court_order_address);
    formData.append('court_order_date', val.court_order_date ?? data?.data?.court_order_date);
    formData.append('url_copyrighted_work', val.url_copyrighted_work ?? data?.data?.url_copyrighted_work);
    formData.append('name_copyright_owner', val.name_copyright_owner ?? data?.data?.name_copyright_owner);
    formData.append('retraction_name', val.retraction_name ?? data?.data?.retraction?.name);
    formData.append('retraction_date', val.retraction_date ?? data?.data?.retraction?.date);
    formData.append('retraction_type', val.retraction_type ?? data?.data?.retraction?.retraction_type);
    formData.append('retraction_reason', val.retraction_reason ?? data?.data?.retraction?.reason);
    formData.append('alleged_infringer_counter_notice', JSON.stringify(counter_notice_form));
    formData.append('court_order', JSON.stringify(court_order_form));
    formData.append('court_order_file', val.court_order_file ? val.court_order_file[0] : null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    mutate(formData as any);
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
