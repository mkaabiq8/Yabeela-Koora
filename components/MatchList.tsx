
import React from 'react';
import { Match } from '../types';
import MatchCard from './MatchCard';

interface MatchListProps {
  matches: Match[];
  onSelectMatch: (match: Match) => void;
  selectedMatch: Match | null;
}

const MatchList: React.FC<MatchListProps> = ({ matches, onSelectMatch, selectedMatch }) => {
  if (matches.length === 0) {
    return (
      <div className="text-center py-10">
        <h3 className="text-xl font-semibold text-gray-700">No Matches Found</h3>
        <p className="text-gray-500 mt-2">Try adjusting your filters to find more games.</p>
      </div>
    );
  }

  return (
    <div>
      {matches.map(match => (
        <MatchCard
          key={match.id}
          match={match}
          onSelect={onSelectMatch}
          isSelected={selectedMatch?.id === match.id}
        />
      ))}
    </div>
  );
};

export default MatchList;
