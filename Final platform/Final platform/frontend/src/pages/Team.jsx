import { useState, useEffect } from 'react';
import { getTeam } from '../api';
import TeamMemberCard from '../components/TeamMemberCard';
import TeamMemberDetail from '../components/TeamMemberDetail';

function Team() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMemberId, setSelectedMemberId] = useState(null);

  useEffect(() => {
    loadTeam();
  }, []);

  const loadTeam = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTeam();
      setTeam(data);
    } catch (err) {
      setError('Failed to load team. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleMemberClick = (memberId) => {
    setSelectedMemberId(memberId);
  };

  const handleCloseModal = () => {
    setSelectedMemberId(null);
    // Reload team to get updated ratings
    loadTeam();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-600">Loading team...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Team Overview</h1>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
          {error}
        </div>
      )}

      {team.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-600">No team members found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map(member => (
            <TeamMemberCard 
              key={member.id} 
              member={member} 
              onClick={() => handleMemberClick(member.id)}
            />
          ))}
        </div>
      )}

      {selectedMemberId && (
        <TeamMemberDetail 
          memberId={selectedMemberId} 
          onClose={handleCloseModal}
        />
      )}

      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="font-semibold text-blue-900 mb-2">Capacity Guidelines</h3>
        <div className="text-sm text-blue-800 space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>Low (0-3 tasks): Optimal workload</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span>Medium (4-6 tasks): Manageable workload</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>High (7+ tasks): High workload - consider redistributing</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Team;

