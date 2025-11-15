function TeamMemberCard({ member }) {
  const getCapacityColor = (taskCount) => {
    if (taskCount <= 3) return 'bg-green-500';
    if (taskCount <= 6) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getCapacityTextColor = (taskCount) => {
    if (taskCount <= 3) return 'text-green-700';
    if (taskCount <= 6) return 'text-yellow-700';
    return 'text-red-700';
  };

  const getCapacityLabel = (taskCount) => {
    if (taskCount <= 3) return 'Low';
    if (taskCount <= 6) return 'Medium';
    return 'High';
  };

  // Assuming 7 tasks = 100% capacity
  const maxCapacity = 7;
  const capacityPercentage = Math.min((member.tasks / maxCapacity) * 100, 100);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getCapacityTextColor(member.tasks)} bg-opacity-20 ${getCapacityColor(member.tasks).replace('bg-', 'bg-').replace('-500', '-100')}`}>
          {getCapacityLabel(member.tasks)}
        </span>
      </div>

      <div className="mb-2">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Tasks Assigned</span>
          <span className="font-medium">{member.tasks} tasks</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-300 ${getCapacityColor(member.tasks)}`}
            style={{ width: `${capacityPercentage}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          {capacityPercentage.toFixed(0)}% capacity
        </p>
      </div>
    </div>
  );
}

export default TeamMemberCard;



