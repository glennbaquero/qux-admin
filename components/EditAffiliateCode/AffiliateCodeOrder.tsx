import MenuBuilder from '@components/MenuBuilder';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_AFFILIATE_CODE_ORDERS } from 'constants/api';
import { AFFILIATE_CODE_ORDER_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AffiliateCodeOrder: FC<{ data?: any }> = ({ data }) => {
  const setId = useById((e) => e.setId);

  const { page, setPage } = useSearch((e) => ({
    page: e.page,
    setPage: e.setPage,
  }));

  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const { data: response } = useQuery(['orders', data?.code, page], FETCH_AFFILIATE_CODE_ORDERS, errorHandler);

  useEffect(() => {
    if (currentNav === 'affiliate-codes') {
      setPage(1);
    }
  }, [currentNav, setPage]);
  const setIds = useIdsList((e) => e.setIds);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll] = useState(false);

  return (
    <>
      <TableControls
        name=""
        currentPage={response?.meta.current_page}
        lastPage={response?.meta.last_page}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
      />
      <Table
        heading={AFFILIATE_CODE_ORDER_HEADING()}
        data={response?.data ?? []}
        actions={(id: string): ReactElement => {
          return (
            <MenuBuilder
              key={id}
              menus={[
                {
                  title: 'View Order',
                  onClick: (): void => {
                    setCurrentNav('edit-order');
                    setId(+id);
                  },
                },
              ]}
            />
          );
        }}
        setIdHandler={setIdHandler}
        checkedAll={checkedAll}
      />
    </>
  );
};

export default AffiliateCodeOrder;
