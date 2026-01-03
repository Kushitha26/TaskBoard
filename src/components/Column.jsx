import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { FaPlus } from 'react-icons/fa';
import Task from './Task';

export default function Column({ 
  columnId, 
  title, 
  tasks, 
  onAddTask, 
  onEditTask, 
  onDeleteTask,
  users 
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: columnId,
  });

  return (
    <div className="column">
      <div className="column-header">
        <h3>{title}</h3>
        <span className="task-count">{tasks.length}</span>
      </div>

      <button className="add-task-button" onClick={() => onAddTask(columnId)}>
        <FaPlus /> Add Task
      </button>

      <SortableContext
        id={columnId}
        items={tasks.map(task => task.id)}
        strategy={verticalListSortingStrategy}
      >
        <div
          ref={setNodeRef}
          className={`task-list ${isOver ? 'dragging-over' : ''}`}
        >
          {tasks.map((task) => (
            <Task
              key={task.id}
              task={task}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
              users={users}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}