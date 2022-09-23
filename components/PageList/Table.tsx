import {
    closestCenter,
    DndContext,
    DragOverlay,
    KeyboardSensor,
    MouseSensor,
    TouchSensor,
    useSensor,
    useSensors
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
    arrayMove,
    SortableContext,
    verticalListSortingStrategy
} from "@dnd-kit/sortable";
import useUser from "@store/useUser";
import axios from "axios";
import { STAGING_URL } from "constants/url";
import { useMemo, useState } from "react";
import { useTable } from "react-table";
import DraggableTableRow from "./DraggableTableRow";
import StaticTableRow from "./StaticTableRow";

function Table({ columns, data, setData }) {

    const user = useUser((e) => e.user);

    const [activeId, setActiveId] = useState();
    if (data == undefined) { data = [] }
    const items = useMemo(() => data?.map(({ id }) => id), [data]);
    // Use the state and functions returned from useTable to build your UI
    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        rows,
        prepareRow
    } = useTable({
        columns,
        data
    });
    const sensors = useSensors(
        useSensor(MouseSensor, {}),
        useSensor(TouchSensor, {}),
        useSensor(KeyboardSensor, {})
    );

    function handleDragStart(event) {
        setActiveId(event.active.id);
    }

    function handleDragEnd(event) {
        const { active, over } = event;
        if (active.id !== over.id) {

            // setData((data) => {
            const oldIndex = items.indexOf(active.id);
            const newIndex = items.indexOf(over.id);
            // if (data == undefined) { data = [] }
            // console.log('handleDragEnd', data, arrayMove(data, oldIndex, newIndex));
            axios.post(`${STAGING_URL}/admin/page/reorder`, { pages: arrayMove(data, oldIndex, newIndex) }, {
                headers: {
                    Authorization: `Bearer ${user?.token}`,
                }
            })
                .then(response => {

                }).catch(error => {

                })
            return arrayMove(data, oldIndex, newIndex);
            // });
        }


        setActiveId(event.active.id);
    }

    function handleDragCancel() {
        // setActiveId(null);
    }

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
            <table {...getTableProps()}>
                <thead>
                    {headerGroups.map((headerGroup) => (
                        <tr {...headerGroup.getHeaderGroupProps()}>
                            {headerGroup.headers.map((column) => (
                                <th {...column.getHeaderProps()}>{column.render("Header")}</th>
                            ))}
                        </tr>
                    ))}
                </thead>
                <tbody {...getTableBodyProps()}>
                    <SortableContext items={items} strategy={verticalListSortingStrategy}>
                        {rows.map((row, i) => {
                            prepareRow(row);
                            return <DraggableTableRow key={row.original.id} row={row} />;
                        })}
                    </SortableContext>
                </tbody>
            </table>
            <DragOverlay>
                {activeId && (
                    <table style={{ width: "100%" }}>
                        <tbody>
                            <StaticTableRow row={selectedRow} />
                        </tbody>
                    </table>
                )}
            </DragOverlay>
        </DndContext>
    );
}

export default Table;
