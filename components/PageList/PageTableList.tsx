import React, { FC } from "react";
import styled from "styled-components";

import useNavigation from "@store/useNavigation";
import { FETCH_LIST } from 'constants/api';
import { useQuery } from 'react-query';
import Table from "./Table";

const Styles = styled.div`
  padding: 1rem;
  width: 100%;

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

const PageTableList: FC = () => {
  const columns = React.useMemo(
    () => [
      {
        Header: "Page Table",
        columns: [
          {
            Header: "Section name",
            accessor: "name"
          },
          {
            Header: "Action",
            accessor: ""
          }
        ]
      },
    ],
    []
  );
  const setNav = useNavigation((e) => e.setPage);

  // const [data, setData] = React.useState(makeData(20));
  let { data } = useQuery('fetchData', FETCH_LIST, {
    onSuccess: (data) => {
      // setNav('page-table-list');
      // console.log('onSuccess', data)
    }
  });
  // console.log('data', data);
  const [datav1, setData] = React.useState(data);
  // console.log('datav1', React.useState(makeData(2)));
  // console.log('test', responseData, data)

  return (
    <Styles>
      <Table columns={columns} data={data} setData={setData} />
    </Styles>
  );
}

export default PageTableList;