import React, { FC } from 'react';
import styled from 'styled-components';

import { Spinner } from '@chakra-ui/react';
import Table from '@components/PageList/Table';
import { FETCH_PAGE_STORE_LIST } from 'constants/api';
import { useQuery } from 'react-query';

const Styles = styled.div`
  padding: 1rem;
  width: 100%;
  overflow: auto;
  height: 80%;

  table {
    border-spacing: 0;
    border: 1px solid black;
    color: black;
    width: 100%;

    thead {
      visibility: collapse;
    }

    tr {
      :last-child {
        td {
          border-bottom: 0;
        }
      }
    }

    th,
    td {
      margin: 0;
      padding: 0.5rem;
      border-bottom: 1px solid black;
      border-right: 1px solid black;

      :last-child {
        border-right: 0;
      }
    }
  }
`;

const StorePageTableList: FC = () => {
  const columns = React.useMemo(
    () => [
      {
        Header: 'Page Table',
        columns: [
          {
            Header: 'Section name',
            accessor: 'name',
          },
          {
            Header: 'Action',
            accessor: '',
          },
        ],
      },
    ],
    []
  );

  const { isFetching, data, refetch } = useQuery('fetchData', FETCH_PAGE_STORE_LIST);

  return (
    <Styles>
      {isFetching ? <Spinner size="xl" /> : <Table columns={columns} data={data?.pages} refetch={refetch} />}
    </Styles>
  );
};

export default StorePageTableList;
