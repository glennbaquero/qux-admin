import { Flex } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_NOTE, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { convertToRaw } from 'draft-js';
import draftToHtml from 'draftjs-to-html';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import NoteInfo from './NoteInfo';

const Note: FC = () => {
  const { data } = useQuery([], FETCH_NOTE, errorHandler);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const { mutate } = useMutation((variable) => axios.post(`${STAGING_URL}/admin/notes/update`, variable, options), {
    onSuccess: ({ data }) => {
      toast(`Successfully ${data.status.message}`);
      setCurrentNav('products');
    },
    onError: ({ response }: any) => {
      toast(response?.data?.message, { status: 'error' });
    },
  });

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
    mutate(formData as any);
  };

  return (
    <PageContainer>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <NoteInfo data={data} />
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default Note;
