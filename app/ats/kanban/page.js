'use client'
import { useState } from 'react'
import Guard from '@/app/(protected)/guard'
import Shell from '@/components/Shell'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'

const initial = {
  Applied: [{ id: '1', name: 'Alice' }, { id: '2', name: 'Bob' }],
  Phone: [{ id: '3', name: 'Charlie' }],
  Onsite: [],
  Offer: []
}

export default function KanbanPage() {
  const [columns, setColumns] = useState(initial)

  function onDragEnd(result) {
    if (!result.destination) return
    const { source, destination } = result
    const sourceCol = columns[source.droppableId]
    const destCol = columns[destination.droppableId]
    const [removed] = sourceCol.splice(source.index, 1)
    destCol.splice(destination.index, 0, removed)
    setColumns({ ...columns })
  }

  return (
    <Guard>
      <Shell active="/ats/kanban">
        <h2 className="text-lg font-semibold mb-4">ATS Kanban Board</h2>
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="grid grid-cols-4 gap-4">
            {Object.entries(columns).map(([colId, tasks]) => (
              <Droppable droppableId={colId} key={colId}>
                {(provided) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className="bg-gray-100 rounded-lg p-3 min-h-[300px]"
                  >
                    <h3 className="font-medium mb-2">{colId}</h3>
                    {tasks.map((task, idx) => (
                      <Draggable key={task.id} draggableId={task.id} index={idx}>
                        {(prov) => (
                          <div
                            ref={prov.innerRef}
                            {...prov.draggableProps}
                            {...prov.dragHandleProps}
                            className="mb-2 p-2 rounded bg-white shadow-sm border"
                          >
                            {task.name}
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            ))}
          </div>
        </DragDropContext>
      </Shell>
    </Guard>
  )
}
