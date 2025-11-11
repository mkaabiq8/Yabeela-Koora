import React from 'react';
import { Match, Player } from '../types';
import StarRatingInput from './StarRatingInput';

interface PlayerRatingProps {
    match: Match;
    currentUser: Player;
    onRatePlayer: (matchId: string, ratedPlayerId: string, rating: number) => void;
}

const PlayerRating: React.FC<PlayerRatingProps> = ({ match, currentUser, onRatePlayer }) => {

    const handleRate = (ratedPlayerId: string, rating: number) => {
        onRatePlayer(match.id, ratedPlayerId, rating);
    };

    const hasUserRated = (ratedPlayerId: string): number => {
        return match.ratings?.[currentUser.id]?.[ratedPlayerId] || 0;
    }

    return (
        <div>
            <h4 className="font-semibold text-gray-800 mb-3">Rate Players</h4>
            <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                {match.players.filter(p => p.id !== currentUser.id).map(player => (
                    <div key={player.id} className="flex justify-between items-center">
                        <div className="flex items-center">
                            <img src={player.avatarUrl} alt={player.name} className="w-8 h-8 rounded-full mr-3" />
                            <span className="text-sm font-medium text-gray-700">{player.name}</span>
                        </div>
                        <StarRatingInput 
                            rating={hasUserRated(player.id)}
                            onRate={(rating) => handleRate(player.id, rating)}
                            disabled={hasUserRated(player.id) > 0}
                        />
                    </div>
                ))}
                 {match.players.filter(p => p.id !== currentUser.id).length === 0 && (
                    <p className="text-sm text-gray-500 text-center">No other players to rate in this match.</p>
                )}
            </div>
        </div>
    );
};

export default PlayerRating;
