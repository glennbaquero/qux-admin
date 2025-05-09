/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from '@chakra-ui/react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import styled from 'styled-components';
import DragHandle from './DragHandle';

const DraggingRow = styled.td`
  background: rgba(127, 207, 250, 0.3);
`;

const TableData = styled.td`
  background: white;
  &:first-of-type {
    min-width: 20ch;
  }
`;

const DraggableTableRow: FC<{ row: any; refetch: any }> = ({ row, refetch }) => {
  const { attributes, listeners, transform, transition, setNodeRef, isDragging } = useSortable({
    id: row.original.id,
  });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition: transition,
  };

  const [setNav, nav] = useNavigation((e) => [e.setPage, e.page]);

  const handleEditPage = (row): void => {
    localStorage.setItem('pageEditData', JSON.stringify(row));
    if (nav === 'store-page-table-list' || nav === 'store-home-page') {
      setNav('store-edit');
    }

    if (nav === 'portal-home-page' || nav === 'page-table-list') {
      setNav('portal-edit');
    }

    if (nav === 'home-page' || nav === 'home-table-list') {
      setNav('home-edit');
    }

    if (nav === 'app-home-page') {
      setNav('app-page-edit');
    }
  };

  const handleDeletePage = (row): void => {
    if (nav === 'portal-home-page') {
      void axios.delete(`${STAGING_URL}/admin/portal-page/${row.original.id}/delete`, options);
      setTimeout(() => {
        refetch();
      }, 1500);
    } else if (nav === 'home-page') {
      void axios.delete(`${STAGING_URL}/admin/page/${row.original.id}/delete`, options);
      setTimeout(() => {
        refetch();
      }, 1500);
    } else if (nav === 'app-home-page') {
      void axios.delete(`${STAGING_URL}/admin/app-page/${row.original.id}/delete`, options);
      setTimeout(() => {
        refetch();
      }, 1500);
    } else {
      void axios.delete(`${STAGING_URL}/admin/store-page/${row.original.id}/delete`, options);
      setTimeout(() => {
        refetch();
      }, 1500);
    }
  };

  return (
    <tr ref={setNodeRef} style={style} {...row.getRowProps()}>
      {isDragging ? (
        <DraggingRow colSpan={row.cells.length}>&nbsp;</DraggingRow>
      ) : (
        row.cells.map((cell, i) => {
          if (i === 0) {
            return (
              <TableData {...cell.getCellProps()}>
                <DragHandle {...attributes} {...listeners} />
                <span>{cell.render('Cell')}</span>
              </TableData>
            );
          }
          return (
            <TableData {...cell.getCellProps()} key={i}>
              <Button borderRadius="5px" variant="success" onClick={(): void => handleEditPage(cell.row.original)}>
                Edit
              </Button>
              &nbsp;
              <Button borderRadius="5px" variant="danger" onClick={(): void => handleDeletePage(cell.row)}>
                Delete
              </Button>
            </TableData>
          );
        })
      )}
    </tr>
  );
};
export default DraggableTableRow;
