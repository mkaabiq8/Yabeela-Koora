import React, { useState, useMemo } from 'react';
import { Match, Player, MatchStatus } from '../types';
import { MapPinIcon, CalendarIcon, ClockIcon, UsersIcon, StarIcon, ArrowLeftIcon } from './Icon';
import ConfirmationModal from './ConfirmationModal';
import PlayerRating from './PlayerRating';

interface MatchDetailsProps {
  match: Match | null;
  onClose: () => void;
  currentUser: Player;
  onJoinMatch: (matchId: string) => void;
  onLeaveMatch: (matchId: string) => void;
  onRatePlayer: (matchId: string, ratedPlayerId: string, rating: number) => void;
}

const getAverageRating = (player: Player) => {
    if (!player.ratings || player.ratings.length === 0) {
        return { average: 0, count: 0 };
    }
    const sum = player.ratings.reduce((acc, r) => acc + r.rating, 0);
    const average = sum / player.ratings.length;
    return { average: Math.round(average * 10) / 10, count: player.ratings.length };
};

const PlayerAvatar: React.FC<{ player: Player }> = ({ player }) => {
    const { average, count } = useMemo(() => getAverageRating(player), [player.ratings]);
    
    return (
        <div className="flex flex-col items-center text-center w-20" title={`${player.name} - ${player.preferredPosition}`}>
            <img src={player.avatarUrl} alt={player.name} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
            <span className="text-xs text-gray-600 mt-1 truncate w-full">{player.name.split(' ')[0]}</span>
            {count > 0 && (
                <div className="flex items-center text-xs text-amber-500">
                    <StarIcon filled className="w-3 h-3 mr-0.5" />
                    <span>{average.toFixed(1)}</span>
                </div>
            )}
        </div>
    );
};


const MatchDetails: React.FC<MatchDetailsProps> = ({ match, onClose, currentUser, onJoinMatch, onLeaveMatch, onRatePlayer }) => {
  const [isLeaveConfirmOpen, setIsLeaveConfirmOpen] = useState(false);

  if (!match) {
    return (
      <div className="hidden md:flex flex-col items-center justify-center h-full bg-white rounded-lg shadow-lg">
        <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.59L7.71 13.3a.996.996 0 111.41-1.41L11 13.17l4.88-4.88a.996.996 0 111.41 1.41L11 17.41z" />
        </svg>
        <h3 className="text-xl font-semibold text-gray-500">Select a match</h3>
        <p className="text-gray-400 mt-1">Details will be shown here.</p>
      </div>
    );
  }

  const playersJoined = match.players.length;
  const progress = (playersJoined / match.playersNeeded) * 100;
  const isFull = playersJoined >= match.playersNeeded;
  const isUserInMatch = match.players.some(p => p.id === currentUser.id);
  const isCompleted = match.status === MatchStatus.Completed;

  const handleLeaveConfirm = () => {
    onLeaveMatch(match.id);
    setIsLeaveConfirmOpen(false);
  };

  const getActionButton = () => {
    if (isCompleted) {
        return (
             <button
                disabled
                className="w-full font-bold py-3 px-4 rounded-lg transition-colors duration-300 text-white bg-gray-400 cursor-not-allowed"
            >
                Match Completed
            </button>
        )
    }

    if (isUserInMatch) {
      return (
        <button
          onClick={() => setIsLeaveConfirmOpen(true)}
          className="w-full font-bold py-3 px-4 rounded-lg transition-colors duration-300 text-white bg-red-600 hover:bg-red-700"
        >
          Leave Match
        </button>
      );
    }
    if (isFull) {
      return (
        <button
          disabled
          className="w-full font-bold py-3 px-4 rounded-lg transition-colors duration-300 text-white bg-gray-400 cursor-not-allowed"
        >
          Match Full
        </button>
      );
    }
    return (
      <button
        onClick={() => onJoinMatch(match.id)}
        className="w-full font-bold py-3 px-4 rounded-lg transition-colors duration-300 text-white bg-green-600 hover:bg-green-700"
      >
        Join Match
      </button>
    );
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-lg h-full overflow-y-auto flex flex-col">
        <div className="p-6">
          <button onClick={onClose} className="md:hidden flex items-center mb-4 text-sm font-medium text-gray-600 hover:text-gray-900">
              <ArrowLeftIcon className="w-4 h-4 mr-1" />
              Back to list
          </button>
          <div className="relative h-48 rounded-lg overflow-hidden -mx-6 -mt-6">
            <img 
              src={`https://picsum.photos/seed/${match.id}/600/300`} 
              alt="Football pitch" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-end p-4">
              <h2 className="text-2xl font-bold text-white">{match.title}</h2>
            </div>
          </div>

          <div className="mt-6 space-y-4 text-gray-700">
            <div className="flex items-center">
              <MapPinIcon className="w-5 h-5 mr-3 text-gray-500" />
              <span>{match.location}</span>
            </div>
            <div className="flex items-center">
              <CalendarIcon className="w-5 h-5 mr-3 text-gray-500" />
              <span>{match.dateTime.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center">
              <ClockIcon className="w-5 h-5 mr-3 text-gray-500" />
              <span>{match.dateTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>
        </div>
        
        <div className="px-6 pb-6 space-y-6 flex-grow">
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Players ({playersJoined}/{match.playersNeeded})</h4>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-3">
              <div className="bg-green-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
            <div className="flex flex-wrap gap-2">
              {match.players.map(player => <PlayerAvatar key={player.id} player={player} />)}
              {Array.from({ length: match.playersNeeded - playersJoined }).map((_, index) => (
                <div key={`empty-${index}`} className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-200 border-2 border-dashed border-gray-300"></div>
              ))}
            </div>
          </div>
          
          {isCompleted && isUserInMatch && (
              <PlayerRating 
                match={match}
                currentUser={currentUser}
                onRatePlayer={onRatePlayer}
              />
          )}

          <div>
              <h4 className="font-semibold text-gray-800 mb-3">Match Details</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="font-semibold text-gray-600">Match Type</p>
                      <p className="text-gray-800">{match.matchType}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="font-semibold text-gray-600">Skill Level</p>
                      <p className="text-gray-800">{match.skillLevel}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="font-semibold text-gray-600">Entry Fee</p>
                      <p className="text-gray-800 font-bold">${match.entryFee > 0 ? match.entryFee.toFixed(2) : 'Free'}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="font-semibold text-gray-600">Organizer</p>
                      <p className="text-gray-800">{match.organizer.name}</p>
                  </div>
              </div>
          </div>
        </div>
        
        {!isCompleted && (
            <div className="p-6 border-t border-gray-200 sticky bottom-0 bg-white">
            {getActionButton()}
            </div>
        )}
      </div>
      <ConfirmationModal
        isOpen={isLeaveConfirmOpen}
        onClose={() => setIsLeaveConfirmOpen(false)}
        onConfirm={handleLeaveConfirm}
        title="Leave Match"
        message="Are you sure you want to leave this match? Your spot will be opened up for other players."
      />
    </>
  );
};

export default MatchDetails;