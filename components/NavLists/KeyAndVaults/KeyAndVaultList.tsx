import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useDeleteModalStore from '@store/useDeleteModal';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_KEYS_VAULTS } from 'constants/api';
import { KEYVAULT_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const KeyAndVaultList: FC = () => {
  const { setVisible, setTitleAndContent, setUrl } = useDeleteModalStore((state) => ({
    setVisible: state.setVisible,
    setTitleAndContent: state.setTitleAndContent,
    setUrl: state.setUrl,
  }));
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

  useEffect(() => {
    if (currentNav === 'keys-and-vaults') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  const { data: response, refetch } = useQuery(['key_vaults', searchText, page], FETCH_KEYS_VAULTS, errorHandler);
  const setId = useById((e) => e.setId);

  const [checkedAll, setCheckedAll] = useState(false);
  return (
    <PageContainer>
      <TableControls
        name="All Keys & Vaults"
        currentPage={response?.meta.current_page || 0}
        lastPage={response?.meta.last_page || 0}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
        onLastPage={(): void => setPage(response?.meta.last_page)}
        onFirstPage={(): void => setPage(1)}
        refetch={refetch}
      />
      {response?.data && (
        <Table
          setIdHandler={setIdHandler}
          heading={KEYVAULT_HEADING((e) => {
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
                    title: 'Edit Key & Vaults',
                    onClick: (): void => {
                      setCurrentNav('edit-key-vault');
                      setId(id);
                    },
                  },
                  {
                    title: 'Delete',
                    onClick: (): void => {
                      setVisible(true);
                      setTitleAndContent(`Delete`, `Are you sure you want to delete this data?`);
                      setUrl(`admin/key-vaults/${id}/delete`);
                      setTimeout(() => refetch(), 2000);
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

export default KeyAndVaultList;
