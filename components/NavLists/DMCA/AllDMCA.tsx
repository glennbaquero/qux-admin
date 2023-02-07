import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import axios from 'axios';
import { FETCH_DMCA, options } from 'constants/api';
import { DMCA_HEADING } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import { FC, ReactElement, useEffect } from 'react';
import { useMutation, useQuery } from 'react-query';
import { keyBy, compact } from 'lodash';
import errorHandler from 'utils/errorHandler';

const AllDMCA: FC = () => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const [id, setId] = useById((e) => [e.id, e.setId]);

  const { searchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
  }));

  useEffect(() => {
    if (currentNav === 'all-dmca') {
      setPage(1);
    }
  }, [currentNav, setPage]);

  const { data: response } = useQuery(['dmca_user', searchText, page], FETCH_DMCA, errorHandler);

  const { mutate } = useMutation(
    (variable: string) =>
      axios.get(`${STAGING_URL}/admin/dmca/print/${id}?form=${variable}`, { ...options, responseType: 'blob' }),
    {
      onSuccess: (data) => {
        const url = window.URL.createObjectURL(data.data);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'DMCA';
        a.click();
        a.remove();
      },
    }
  );

  const objectifiedResponse = keyBy(response?.data, 'id');

  return (
    <>
      <PageContainer>
        <TableControls
          name="All DMCA"
          currentPage={response?.meta.current_page || 0}
          lastPage={response?.meta.last_page || 0}
          onNext={(): void => setPage(page + 1)}
          onPrev={(): void => setPage(page - 1)}
        />
        {response?.data && (
          <Table
            heading={DMCA_HEADING}
            data={response.data}
            actions={(id: string): ReactElement => {
              return (
                <MenuBuilder
                  key={id}
                  menus={compact([
                    {
                      title: 'Show DMCA',
                      onClick: (): void => {
                        setCurrentNav('dmca-edit');
                        setId(id);
                      },
                    },
                    {
                      title: 'Download DMCA',
                      onClick: (): void => {
                        setId(id);
                        mutate('dmca');
                      },
                    },
                    objectifiedResponse[id].counter_notice && {
                      title: 'Download Counter Notice',
                      onClick: (): void => {
                        setId(id);
                        mutate('counter_notice');
                      },
                    },
                    objectifiedResponse[id].court_order && {
                      title: 'Download Court Order',
                      onClick: (): void => {
                        setId(id);
                        mutate('court_order');
                      },
                    },
                    objectifiedResponse[id].retraction && {
                      title: 'Download Retraction',
                      onClick: (): void => {
                        setId(id);
                        mutate('retraction');
                      },
                    },
                  ])}
                />
              );
            }}
          />
        )}
      </PageContainer>
    </>
  );
};

export default AllDMCA;
