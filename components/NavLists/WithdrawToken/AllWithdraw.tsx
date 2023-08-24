import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import axios from 'axios';
import { FETCH_WITHDRAWS, options } from 'constants/api';
import { WITHDRAWS_HEADING } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import { FC, ReactElement, useEffect } from 'react';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';

const AllWithdraw: FC = () => {
  const [currentNav] = useNavigation((e) => [e.page, e.setPage]);

  const setIds = useIdsList((e) => e.setIds);
  const setWithdrawId = useById((e) => e.setId);
  const withdrawId = useById((e) => e.id);
  const { mutate } = useMutation(
    () => axios.post(`${STAGING_URL}/admin/token-withdraw/${withdrawId}/approve?status=approved`, null, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
      },
      onError: () => {
        toast(`Failed to update `, { status: 'error' });
      },
    }
  );

  const { searchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
  }));

  useEffect(() => {
    if (currentNav === 'all-withdraw') {
      nextPrevPage(1);
    }
  }, [currentNav, nextPrevPage]);

  const { data: response } = useQuery(['withdraw', searchText, page], FETCH_WITHDRAWS, errorHandler);

  return (
    <PageContainer>
      <TableControls
        name="All Withdraw"
        currentPage={response?.meta.current_page}
        lastPage={response?.meta.last_page}
        onNext={(): void => nextPrevPage(page + 1)}
        onPrev={(): void => nextPrevPage(page - 1)}
        updateUrl="admin/token-withdraw/bulk-approve"
        selectOptions={[
          {
            key: 'approve',
            name: 'Bulk Approved Withdrawals',
          },
        ]}
      />
      <Table
        heading={WITHDRAWS_HEADING((e) => {
          if (e.target.checked) {
            setIds(response?.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
          } else {
            setIds([]);
          }
        })}
        data={response?.data ?? []}
        actions={(id: string): ReactElement => {
          return (
            <MenuBuilder
              key={id}
              menus={[
                {
                  title: 'Approve',
                  onClick: (): void => {
                    setWithdrawId(+id);
                    mutate();
                  },
                },
              ]}
            />
          );
        }}
      />
    </PageContainer>
  );
};

export default AllWithdraw;
