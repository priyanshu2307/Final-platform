function TeamMemberCard({ member, onClick }) {
  const getColor = (count) => {
    if (count <= 3) return 'bg-green-500';
    if (count <= 6) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getTextColor = (count) => {
    if (count <= 3) return 'text-green-700';
    if (count <= 6) return 'text-yellow-700';
    return 'text-red-700';
  };

  const getLabel = (count) => {
    if (count <= 3) return 'Low';
    if (count <= 6) return 'Medium';
    return 'High';
  };

  const maxCapacity = 7;
  const capacityPercentage = Math.min((member.tasks / maxCapacity) * 100, 100);

  return (
    <div 
      className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow duration-200 hover:border-blue-300 border-2 border-transparent"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
          {member.role && (
            <p className="text-sm text-gray-500 mt-1">{member.role}</p>
          )}
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getTextColor(member.tasks)} bg-opacity-20 ${getColor(member.tasks).replace('bg-', 'bg-').replace('-500', '-100')}`}>
          {getLabel(member.tasks)}
        </span>
      </div>

      <div className="mb-2">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Tasks Assigned</span>
          <span className="font-medium">{member.tasks} tasks</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-300 ${getColor(member.tasks)}`}
            style={{ width: `${capacityPercentage}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-1">
          {capacityPercentage.toFixed(0)}% capacity
        </p>
      </div>

      {member.rating && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="flex items-center space-x-1">
            <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
            <span className="text-sm font-medium text-gray-700">{member.rating.toFixed(1)}</span>
          </div>
        </div>
      )}

      <div className="mt-3 text-xs text-blue-600 font-medium">
        Click to view details →
      </div>
    </div>
  );
}

export default TeamMemberCard;

