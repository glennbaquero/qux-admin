import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useDeleteModal from '@store/useDeleteModal';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_ENCRYPTED_PAGE } from 'constants/api';
import { ENCRYPTED_PAGE_HEADING } from 'constants/mockData';
import { compact } from 'lodash';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const WordpressEncryptedPages: FC = () => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const { setVisible, setTitleAndContent, setUrl, setNav } = useDeleteModal((e) => ({
    setVisible: e.setVisible,
    setTitleAndContent: e.setTitleAndContent,
    setUrl: e.setUrl,
    setNav: e.setNav,
  }));

  const setTempId = useById((e) => e.setId);
  const { searchText, setSearchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'all-wordpress-encrypted-page') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  const setIds = useIdsList((e) => e.setIds);
  const { data: response, refetch } = useQuery(
    ['wordpressEncyptedPage', searchText, page],
    FETCH_ENCRYPTED_PAGE,
    errorHandler
  );
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <>
      <PageContainer>
        <TableControls
          name="All Encrypted Page"
          currentPage={response?.meta.current_page || 0}
          lastPage={response?.meta.last_page || 0}
          onNext={(): void => setPage(page + 1)}
          onPrev={(): void => setPage(page - 1)}
          onLastPage={(): void => setPage(response?.meta.last_page)}
          onFirstPage={(): void => setPage(1)}
        />
        {response?.data && (
          <Table
            heading={ENCRYPTED_PAGE_HEADING((e) => {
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
                      title: 'Show page',
                      onClick: (): void => {
                        setCurrentNav('edit-wordpress-encrypted-page');
                        setTempId(id);
                      },
                    },
                    {
                      title: 'Delete page',
                      onClick: (): void => {
                        setVisible(true);
                        setTitleAndContent(`Delete page`, `Are you sure you want to delete the Page?`);
                        setUrl(`admin/encrypted-pages/${+id}/destroy`);
                        setNav('all-wordpress-encrypted-page');
                        setTimeout(() => refetch(), 2000);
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

export default WordpressEncryptedPages;
