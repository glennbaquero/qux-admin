import { Flex } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import axios from 'axios';
import { FETCH_NOTE, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { convertToRaw } from 'draft-js';
import draftToHtml from 'draftjs-to-html';
import { FC, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import NoteInfo from './NoteInfo';

const Note: FC = () => {
  const { data, refetch } = useQuery([], FETCH_NOTE, errorHandler);
  const { mutate } = useMutation((variable) => axios.post(`${STAGING_URL}/admin/notes/update`, variable, options), {
    onSuccess: ({}) => {
      toast(`Successful update`);
      refetch();
    },
    onError: ({ response }: any) => {
      toast(response?.data?.message, { status: 'error' });
    },
  });

  const [tcAsUrl, setTcAsUrl] = useState(data?.note?.tc_as_url);
  const [policyAsUrl, setPolicyAsUrl] = useState(data?.note?.policy_as_url);
  const [returnAndRefundPolicy, setReturnAndRefundPolicyAsUrl] = useState(data?.note?.refund_and_returns_policy_as_url);

  // const [, setEditorState] = useState<any | null>(null);
  const methods = useForm();
  const { handleSubmit } = methods;
  const onSubmit = async (val): Promise<void> => {
    const formData = new FormData();
    formData.append('about', val.about ? draftToHtml(convertToRaw(val.about.getCurrentContent())) : data?.note?.about);
    formData.append(
      'terms_and_condition',
      val.terms_and_condition
        ? draftToHtml(convertToRaw(val.terms_and_condition.getCurrentContent()))
        : data?.note?.terms_and_condition
    );
    formData.append(
      'policy',
      val.policy ? draftToHtml(convertToRaw(val.policy.getCurrentContent())) : data?.note?.policy
    );
    formData.append(
      'refund_and_returns_policy',
      val.refund_and_returns_policy
        ? draftToHtml(convertToRaw(val.refund_and_returns_policy.getCurrentContent()))
        : data?.note?.refund_and_returns_policy
    );
    formData.append('tc_as_url', tcAsUrl);
    formData.append('policy_as_url', policyAsUrl);
    formData.append('terms_and_condition_url', val.terms_and_condition_url ?? data?.note?.terms_and_condition_url);
    formData.append('policy_url', val.policy_url ?? data?.note?.policy_url);
    formData.append(
      'refund_and_returns_policy_url',
      val.refund_and_returns_policy_url ?? data?.note?.refund_and_returns_policy_url
    );
    mutate(formData as any);
  };

  return (
    <PageContainer>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <NoteInfo
              data={data}
              setPolicyAsUrl={setPolicyAsUrl}
              setTcAsUrl={setTcAsUrl}
              tcAsUrl={tcAsUrl}
              policyAsUrl={policyAsUrl}
              setReturnAndRefundPolicyAsUrl={setReturnAndRefundPolicyAsUrl}
              returnAndRefundPolicyAsUrl={returnAndRefundPolicy}
              setAbout={setAbout}
            />
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default Note;
