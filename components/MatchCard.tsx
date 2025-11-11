
import React from 'react';
import { Match, SkillLevel } from '../types';
import { MapPinIcon, CalendarIcon, ClockIcon, UsersIcon, ShieldCheckIcon } from './Icon';

interface MatchCardProps {
  match: Match;
  onSelect: (match: Match) => void;
  isSelected: boolean;
}

const skillLevelColorMap: Record<SkillLevel, string> = {
  [SkillLevel.Beginner]: 'bg-blue-100 text-blue-800',
  [SkillLevel.Intermediate]: 'bg-yellow-100 text-yellow-800',
  [SkillLevel.Pro]: 'bg-red-100 text-red-800',
  [SkillLevel.Any]: 'bg-gray-100 text-gray-800',
};

const MatchCard: React.FC<MatchCardProps> = ({ match, onSelect, isSelected }) => {
  const playersJoined = match.players.length;
  const cardClasses = `bg-white rounded-lg shadow-md p-4 mb-4 cursor-pointer transition-all duration-300 ease-in-out hover:shadow-lg hover:scale-[1.02] ${isSelected ? 'ring-2 ring-green-500' : 'border border-transparent'}`;

  return (
    <div className={cardClasses} onClick={() => onSelect(match)}>
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-bold text-gray-800">{match.title}</h3>
        <div className={`px-2 py-1 text-xs font-semibold rounded-full ${skillLevelColorMap[match.skillLevel]}`}>
          {match.skillLevel}
        </div>
      </div>
      <div className="text-sm text-gray-600 mt-2 space-y-2">
        <div className="flex items-center">
          <MapPinIcon className="w-4 h-4 mr-2 text-gray-500" />
          <span>{match.location}</span>
        </div>
        <div className="flex items-center">
          <CalendarIcon className="w-4 h-4 mr-2 text-gray-500" />
          <span>{match.dateTime.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</span>
        </div>
        <div className="flex items-center">
          <ClockIcon className="w-4 h-4 mr-2 text-gray-500" />
          <span>{match.dateTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
        <div className="flex items-center text-sm text-green-700 font-semibold">
          <UsersIcon className="w-5 h-5 mr-2" />
          <span>{playersJoined} / {match.playersNeeded} Joined</span>
        </div>
        <div className="text-sm text-gray-800 font-bold">
          ${match.entryFee > 0 ? match.entryFee.toFixed(2) : 'Free'}
        </div>
      </div>
    </div>
  );
};

export default MatchCard;
