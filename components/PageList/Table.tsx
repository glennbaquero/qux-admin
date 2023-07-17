/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box } from '@chakra-ui/react';
import {
  closestCenter,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import useUser from '@store/useUser';
import axios from 'axios';
import { STAGING_URL } from 'constants/url';
import { FC, useMemo, useState } from 'react';
import { useTable } from 'react-table';
import DraggableTableRow from './DraggableTableRow';
import StaticTableRow from './StaticTableRow';

const Table: FC<{ columns: any; data: any; refetch: any }> = ({ columns, data, refetch }) => {
  const user = useUser((e) => e.user);

  const [activeId, setActiveId] = useState<number | null>(0);
  if (data == undefined) {
    data = [];
  }

  const items = useMemo(() => data?.map(({ id }) => id), [data]);
  const [temp, setTemp] = useState(data);

  // Use the state and functions returned from useTable to build your UI
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } = useTable({
    columns,
    data,
  });
  const sensors = useSensors(useSensor(MouseSensor, {}), useSensor(TouchSensor, {}), useSensor(KeyboardSensor, {}));

  const handleDragStart = (event): void => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = async (event): Promise<any> => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const activeIndex = items.indexOf(active.id);
      const overIndex = items.indexOf(over.id);

      await axios.post(
        `${STAGING_URL}/admin/page/reorder`,
        { pages: arrayMove(data, activeIndex, overIndex) },
        {
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
        }
      );

      refetch();
      return setTemp(arrayMove(data, activeIndex, overIndex));
    }
    setActiveId(event.active.id);
  };

  const handleDragCancel = (): void => {
    setActiveId(null);
  };

  const selectedRow = useMemo(() => {
    if (!activeId) {
      return null;
    }
    const row = rows.find(({ original }) => original.id === activeId);
    prepareRow(row);
    return row;
  }, [activeId, rows, prepareRow]);

  // Render the UI for your table
  return (
    <DndContext
      sensors={sensors}
      onDragEnd={handleDragEnd}
      onDragStart={handleDragStart}
      onDragCancel={handleDragCancel}
      collisionDetection={closestCenter}
      modifiers={[restrictToVerticalAxis]}
    >
      {data.length ? (
        <table {...getTableProps()}>
          <thead>
            {headerGroups.map((headerGroup, i) => (
              <tr {...headerGroup.getHeaderGroupProps()} key={i}>
                {headerGroup.headers.map((column, index) => (
                  <th {...column.getHeaderProps()} key={index}>
                    {column.render('Header')}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody {...getTableBodyProps()}>
            <SortableContext items={temp} strategy={verticalListSortingStrategy}>
              {rows.map((row) => {
                prepareRow(row);
                return <DraggableTableRow key={row.original.id} row={row} refetch={refetch} />;
              })}
            </SortableContext>
          </tbody>
        </table>
      ) : (
        <Box textAlign="center" my="15rem" color="gray.200">
          No Current Data!
        </Box>
      )}
      <DragOverlay>
        {activeId && (
          <table style={{ width: '100%' }}>
            <tbody>
              <StaticTableRow row={selectedRow} />
            </tbody>
          </table>
        )}
      </DragOverlay>
    </DndContext>
  );
};

export default Table;
