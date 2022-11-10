import { Button } from '@chakra-ui/react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import useNavigation from '@store/useNavigation';
import useUser from '@store/useUser';
import axios from 'axios';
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

const DraggableTableRow: FC<{ row: any }> = ({ row }) => {
  const { attributes, listeners, transform, transition, setNodeRef, isDragging } = useSortable({
    id: row.original.id,
  });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition: transition,
  };

  const setNav = useNavigation((e) => e.setPage);
  const user = useUser((e) => e.user);

  const handleEditPage = (row): void => {
    localStorage.setItem('pageEditData', JSON.stringify(row));
    setNav('portal-edit');
  };

  const handleDeletePage = (row): void => {
    void axios.delete(`${STAGING_URL}/admin/page/${row.id}/delete`, {
      headers: {
        Authorization: `Bearer ${user?.token}`,
      },
    });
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
              <Button borderRadius="5px" variant="danger" onClick={(): void => handleDeletePage(cell.row.original)}>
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
