import { Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_AGREEMENT_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { convertToRaw } from 'draft-js';
import draftToHtml from 'draftjs-to-html';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import AgreementInfo from './AgreementInfo';

const EditAgreement: FC = () => {
  const agreementId = useById((e) => e.id);
  const { data } = useQuery(['agreementId', agreementId], FETCH_AGREEMENT_ID, errorHandler);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/agreements/update/${agreementId}`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('all-agreements');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  // const [, setEditorState] = useState<any | null>(null);
  const methods = useForm();
  const { handleSubmit } = methods;
  const onSubmit = async (val): Promise<void> => {
    const formData = new FormData();

    formData.append('name', val.name ?? data?.data?.name);
    formData.append('version', val.version ?? data?.data?.version);
    formData.append('type', val.type ? val.type?.key : data?.data?._type);
    // formData.append('description', val.description ?? data?.data?.description);
    formData.append(
      'content',
      val.content ? draftToHtml(convertToRaw(val.content.getCurrentContent())) : data?.data?.content
    );
    mutate(formData as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        {data?.data?.name}
      </Text>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <AgreementInfo data={data?.data} />
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default EditAgreement;
