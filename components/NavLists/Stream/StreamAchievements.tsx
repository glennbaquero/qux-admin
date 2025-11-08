import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_STREAM_ACHIEVEMENTS } from 'constants/api';
import { STREAM_ACHIEVEMENT_HEADING } from 'constants/mockData';
import { compact } from 'lodash';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const StreamAchievements: FC = () => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const setTempId = useById((e) => e.setId);

  const { searchText, setSearchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'stream-achievements') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  const setIds = useIdsList((e) => e.setIds);
  const { data: response } = useQuery(['dmca_user', searchText, page], FETCH_STREAM_ACHIEVEMENTS, errorHandler);

  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };

  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <>
      <PageContainer>
        <TableControls
          name="All Stream Achievement"
          currentPage={response?.meta.current_page || 0}
          lastPage={response?.meta.last_page || 0}
          onNext={(): void => setPage(page + 1)}
          onPrev={(): void => setPage(page - 1)}
          onLastPage={(): void => setPage(response?.meta.last_page)}
          onFirstPage={(): void => setPage(1)}
        />
        {response?.data && (
          <Table
            heading={STREAM_ACHIEVEMENT_HEADING((e) => {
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
                      title: 'Show Stream Achievement',
                      onClick: (): void => {
                        setCurrentNav('edit-stream-achievement');
                        setTempId(id);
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

export default StreamAchievements;
