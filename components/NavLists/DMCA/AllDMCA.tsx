import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import axios from 'axios';
import { FETCH_DMCA, options } from 'constants/api';
import { DMCA_HEADING } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import { compact, keyBy } from 'lodash';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllDMCA: FC = () => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const setTempId = useById((e) => e.setId);
  const [filename, setFilename] = useState<string>('DMCA');

  const { searchText, setSearchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'all-dmca') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  const setIds = useIdsList((e) => e.setIds);
  const { data: response } = useQuery(['dmca_user', searchText, page], FETCH_DMCA, errorHandler);

  const { mutate } = useMutation(
    (variable: { id: string; type: string }) =>
      axios.get(`${STAGING_URL}/admin/dmca/print/${variable.id}?form=${variable.type}`, {
        ...options,
        responseType: 'blob',
      }),
    {
      onSuccess: (data) => {
        const url = window.URL.createObjectURL(data.data);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        a.remove();
      },
    }
  );

  const objectifiedResponse = keyBy(response?.data, 'id');
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };

  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <>
      <PageContainer>
        <TableControls
          name="All DMCA"
          currentPage={response?.meta.current_page || 0}
          lastPage={response?.meta.last_page || 0}
          onNext={(): void => setPage(page + 1)}
          onPrev={(): void => setPage(page - 1)}
          onLastPage={(): void => setPage(response?.meta.last_page)}
          onFirstPage={(): void => setPage(1)}
        />
        {response?.data && (
          <Table
            heading={DMCA_HEADING((e) => {
              if (e.target.checked) {
                setIds(response.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
                setCheckedAll(true);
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
                  menus={compact([
                    {
                      title: 'Show DMCA',
                      onClick: (): void => {
                        setCurrentNav('dmca-edit');
                        setTempId(id);
                      },
                    },
                    {
                      title: 'Download DMCA',
                      onClick: (): void => {
                        setFilename('DMCA');
                        setTimeout(() => mutate({ id, type: 'dmca' }), 500);
                      },
                    },
                    objectifiedResponse[id].counter_notice && {
                      title: 'Download Counter Notice',
                      onClick: (): void => {
                        setFilename('Counter Notice');
                        setTimeout(() => mutate({ id, type: 'counter_notice' }), 500);
                      },
                    },
                    objectifiedResponse[id].court_order && {
                      title: 'Download Court Order',
                      onClick: (): void => {
                        setFilename('Court Order');
                        setTimeout(() => mutate({ id, type: 'court_order' }), 500);
                      },
                    },
                    objectifiedResponse[id].retraction && {
                      title: 'Download Retraction',
                      onClick: (): void => {
                        setFilename('Retraction');
                        setTimeout(() => mutate({ id, type: 'retraction' }), 500);
                      },
                    },
                  ])}
                />
              );
            }}
            checkedAll={checkedAll}
            setIdHandler={setIdHandler}
          />
        )}
      </PageContainer>
    </>
  );
};

export default AllDMCA;
