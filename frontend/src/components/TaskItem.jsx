function TaskItem({ task, onToggle, onDelete }) {
  const isComplete = task.status === 'Complete';

  return (
    <div className={`flex items-center justify-between p-4 bg-white rounded-lg border ${
      isComplete ? 'border-green-200 bg-green-50' : 'border-gray-200'
    } transition-all`}>
      <div className="flex items-center space-x-3 flex-1">
        <button
          onClick={() => onToggle(task.id)}
          className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
            isComplete
              ? 'bg-green-500 border-green-500'
              : 'border-gray-300 hover:border-green-400'
          }`}
          aria-label={isComplete ? 'Mark incomplete' : 'Mark complete'}
        >
          {isComplete && (
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>
        <div className="flex-1">
          <p className={`text-gray-900 ${isComplete ? 'line-through text-gray-500' : ''}`}>
            {task.name}
          </p>
          {task.assignedTo && (
            <p className="text-sm text-gray-500 mt-1">
              Assigned to: {task.assignedTo}
            </p>
          )}
        </div>
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className="ml-4 text-gray-400 hover:text-red-600 transition-colors"
        aria-label="Delete task"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}

export default TaskItem;



