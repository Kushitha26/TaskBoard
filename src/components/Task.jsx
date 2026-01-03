import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FaCalendar, FaUser, FaEdit, FaTrash } from 'react-icons/fa';
import { format } from 'date-fns';

export default function Task({ task, onEdit, onDelete, users }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const assignedUser = users.find(u => u.id === task.assigned_to);
  const isOverdue = task.due_date && new Date(task.due_date) < new Date();

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`task-card ${isDragging ? 'dragging' : ''}`}
      {...attributes}
      {...listeners}
    >
      <div className="task-header">
        <h4>{task.title}</h4>
        <div className="task-actions" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => onEdit(task)} className="icon-button">
            <FaEdit />
          </button>
          <button onClick={() => onDelete(task.id)} className="icon-button">
            <FaTrash />
          </button>
        </div>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-meta">
        {assignedUser && (
          <div className="task-meta-item">
            <FaUser />
            <span>{assignedUser.full_name || assignedUser.email}</span>
          </div>
        )}

        {task.due_date && (
          <div className={`task-meta-item ${isOverdue ? 'overdue' : ''}`}>
            <FaCalendar />
            <span>{format(new Date(task.due_date), 'MMM dd, yyyy')}</span>
          </div>
        )}
      </div>
    </div>
  );
}