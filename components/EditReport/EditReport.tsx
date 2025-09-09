import { Flex } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import { FETCH_REPORT_ID } from 'constants/api';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import ReportInfo from './ReportInfo';

const EditReport: FC = () => {
  const reportId = useById((e) => e.id);
  const { data } = useQuery(['reportId', reportId], FETCH_REPORT_ID, errorHandler);

  const methods = useForm();

  return (
    <PageContainer>
      <FormProvider {...methods}>
        <Flex>
          <ReportInfo data={data?.data} />
        </Flex>
      </FormProvider>
    </PageContainer>
  );
};

export default EditReport;
