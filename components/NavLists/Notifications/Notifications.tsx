import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import axios from 'axios';
import { FETCH_NOTIFICATIONS, options } from 'constants/api';
import { NOTIFICATION_HEADING } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';

const Notifications: FC = () => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const setIds = useIdsList((e) => e.setIds);

  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };

  const { searchText, setSearchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  const { mutate } = useMutation(
    (variable: { id: string }) => axios.post(`${STAGING_URL}/admin/notifications/${variable.id}/resend`, {}, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  useEffect(() => {
    if (currentNav === 'ssn-info') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  const { data: response } = useQuery(['notification', searchText, page], FETCH_NOTIFICATIONS, errorHandler);
  const setId = useById((e) => e.setId);

  const [checkedAll, setCheckedAll] = useState(false);
  return (
    <PageContainer>
      <TableControls
        name="All Email Notifications"
        currentPage={response?.meta.current_page || 0}
        lastPage={response?.meta.last_page || 0}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
        onLastPage={(): void => setPage(response?.meta.last_page)}
        onFirstPage={(): void => setPage(1)}
        deleteUrl="admin/users/update-status/info/bulk-delete"
        updateUrl="admin/users/update/info-status/bulk-update"
        selectOptions={[
          {
            key: 'resend',
            name: 'Bulk Resend',
          },
        ]}
      />
      {response?.data && (
        <Table
          setIdHandler={setIdHandler}
          heading={NOTIFICATION_HEADING((e) => {
            if (e.target.checked) {
              setCheckedAll(true);
              // // setIds(response.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
            } else {
              setIds([]);
              setCheckedAll(false);
            }
          })}
          data={response.data}
          actions={(id: string): ReactElement => {
            return (
              <MenuBuilder
                key={id}
                menus={[
                  {
                    title: 'Show Notificaiton',
                    onClick: (): void => {
                      setCurrentNav('show-notification');
                      setId(id);
                    },
                  },
                  {
                    title: 'Resend Email',
                    onClick: (): void => {
                      mutate({ id });
                    },
                  },
                ]}
              />
            );
          }}
          checkedAll={checkedAll}
        />
      )}
    </PageContainer>
  );
};

export default Notifications;
