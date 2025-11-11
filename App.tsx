import React, { useState, useMemo, useEffect } from 'react';
import { Match, Player, SkillLevel, Position, MatchType, MatchStatus } from './types';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import MatchList from './components/MatchList';
import MatchDetails from './components/MatchDetails';
import CreateMatchForm, { FormState } from './components/CreateMatchForm';


// --- MOCK DATA GENERATION ---
const createMockPlayers = (count: number): Player[] => {
  const firstNames = ['John', 'Mike', 'Dave', 'Steve', 'Chris', 'Tom', 'Paul', 'Mark', 'Rob', 'Liam', 'Sarah', 'Jen', 'Laura', 'Emily', 'Kate'];
  const lastNames = ['Smith', 'Jones', 'Williams', 'Brown', 'Davis', 'Miller', 'Wilson', 'Moore', 'Taylor', 'Hall'];
  const positions = Object.values(Position);
  const skillLevels = Object.values(SkillLevel).filter(s => s !== SkillLevel.Any);

  return Array.from({ length: count }, (_, i) => ({
    id: `player-${i + 1}`,
    name: `${firstNames[i % firstNames.length]} ${lastNames[i % lastNames.length]}`,
    avatarUrl: `https://i.pravatar.cc/48?u=player${i + 1}`,
    skillLevel: skillLevels[i % skillLevels.length],
    preferredPosition: positions[i % positions.length],
    matchesPlayed: Math.floor(Math.random() * 50),
    wins: Math.floor(Math.random() * 30),
    goals: Math.floor(Math.random() * 20),
    ratings: Array.from({ length: Math.floor(Math.random() * 20) + 5 }, () => ({ raterId: `player-${Math.floor(Math.random() * 50) + 1}`, rating: Math.floor(Math.random() * 3) + 3 })), // Random ratings between 3 and 5
  }));
};

const initialPlayers = createMockPlayers(50);
const currentUser = initialPlayers[49]; // Let's pretend this is our logged-in user

const createMockMatches = (count: number, allPlayers: Player[]): Match[] => {
  const titles = ['Evening Kickabout', 'Wednesday 5-a-side', 'Pro League Tryouts', 'Sunday Football Fun', 'Beginner Friendly Game'];
  const locations = ['Central Park Pitch A', 'Riverside Arena', 'Northwood Sports Complex', 'City Football Hub', 'Eastside Community Field'];
  const matchTypes = Object.values(MatchType);
  const skillLevels = Object.values(SkillLevel).filter(s => s !== SkillLevel.Any);

  return Array.from({ length: count }, (_, i) => {
    const playersNeeded = [10, 14, 22][i % 3];
    const isCompleted = i < 5; // Make first 5 matches completed
    const dateTime = isCompleted 
      ? new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000)
      : new Date(Date.now() + (i + 1) * 24 * 60 * 60 * 1000 + Math.random() * 12 * 60 * 60 * 1000);
    
    const playersJoinedCount = Math.floor(Math.random() * (playersNeeded - 4)) + 4;
    const players = [...allPlayers].sort(() => 0.5 - Math.random()).slice(0, playersJoinedCount)
        .filter(p => p.id !== currentUser.id);

    return {
      id: `match-${i + 1}`,
      title: `${titles[i % titles.length]} #${i + 1}`,
      location: locations[i % locations.length],
      dateTime: dateTime,
      playersNeeded: playersNeeded,
      matchType: matchTypes[i % matchTypes.length],
      entryFee: [0, 5, 10][i % 3],
      skillLevel: skillLevels[i % skillLevels.length],
      organizer: allPlayers[i % allPlayers.length],
      players: isCompleted && !players.some(p => p.id === currentUser.id) ? [...players, currentUser] : players, // Add user to completed matches
      status: isCompleted ? MatchStatus.Completed : MatchStatus.Upcoming,
      ratings: {},
    };
  });
};
// --- END MOCK DATA ---

const App: React.FC = () => {
  const [allPlayers, setAllPlayers] = useState<Player[]>(initialPlayers);
  const [matches, setMatches] = useState<Match[]>(() => createMockMatches(20, initialPlayers));
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Filter States
  const [skillLevel, setSkillLevel] = useState<SkillLevel>(SkillLevel.Any);
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  
  // Mobile view state
  const [showDetailsMobile, setShowDetailsMobile] = useState(false);
  
  const handleCreateMatch = (formData: FormState) => {
    const newMatch: Match = {
      id: `match-${Date.now()}`,
      title: formData.title,
      location: formData.location,
      dateTime: new Date(`${formData.date}T${formData.time}`),
      playersNeeded: parseInt(formData.playersNeeded, 10),
      matchType: formData.matchType,
      entryFee: formData.entryFee ? parseFloat(formData.entryFee) : 0,
      skillLevel: formData.skillLevel,
      organizer: currentUser, // New matches are organized by the current user
      players: [],
      status: MatchStatus.Upcoming,
      ratings: {},
    };
    setMatches(prevMatches => [...prevMatches, newMatch].sort((a,b) => a.dateTime.getTime() - b.dateTime.getTime()));
    setIsCreateModalOpen(false);
  };

  const handleJoinMatch = (matchId: string) => {
    setMatches(prevMatches => {
      const newMatches = prevMatches.map(match => {
        if (match.id === matchId) {
          if (match.players.length < match.playersNeeded && !match.players.some(p => p.id === currentUser.id)) {
            const updatedMatch = { ...match, players: [...match.players, currentUser] };
            if (selectedMatch?.id === matchId) {
                setSelectedMatch(updatedMatch);
            }
            return updatedMatch;
          }
        }
        return match;
      });
      return newMatches;
    });
  };

  const handleLeaveMatch = (matchId: string) => {
    setMatches(prevMatches => {
        const newMatches = prevMatches.map(match => {
            if (match.id === matchId) {
                const updatedPlayers = match.players.filter(p => p.id !== currentUser.id);
                const updatedMatch = { ...match, players: updatedPlayers };
                 if (selectedMatch?.id === matchId) {
                    setSelectedMatch(updatedMatch);
                }
                return updatedMatch;
            }
            return match;
        });
        return newMatches;
    });
  };

  const handleRatePlayer = (matchId: string, ratedPlayerId: string, rating: number) => {
    // Update the match to record the rating
    setMatches(prevMatches => {
        const newMatches = prevMatches.map(match => {
            if (match.id === matchId) {
                const newMatchRatings = { ...match.ratings };
                if (!newMatchRatings[currentUser.id]) {
                    newMatchRatings[currentUser.id] = {};
                }
                newMatchRatings[currentUser.id][ratedPlayerId] = rating;
                const updatedMatch = { ...match, ratings: newMatchRatings };

                if (selectedMatch?.id === matchId) {
                    setSelectedMatch(updatedMatch);
                }
                return updatedMatch;
            }
            return match;
        });
        return newMatches;
    });

    // Update the player's permanent record
    setAllPlayers(prevPlayers => {
        return prevPlayers.map(player => {
            if (player.id === ratedPlayerId) {
                const existingRatingIndex = player.ratings.findIndex(r => r.raterId === currentUser.id);
                const newRatings = [...player.ratings];
                if (existingRatingIndex > -1) {
                    newRatings[existingRatingIndex] = { raterId: currentUser.id, rating };
                } else {
                    newRatings.push({ raterId: currentUser.id, rating });
                }
                return { ...player, ratings: newRatings };
            }
            return player;
        });
    });
  };

  const handleSelectMatch = (match: Match) => {
    // Replace player objects in the match with the latest from allPlayers state
    const playerIds = match.players.map(p => p.id);
    const updatedPlayers = allPlayers.filter(p => playerIds.includes(p.id));
    const organizer = allPlayers.find(p => p.id === match.organizer.id) || match.organizer;

    setSelectedMatch({ ...match, players: updatedPlayers, organizer });
    
    if (window.innerWidth < 768) {
        setShowDetailsMobile(true);
    }
  };

  const handleCloseDetails = () => {
    setSelectedMatch(null);
    setShowDetailsMobile(false);
  }

  const filteredMatches = useMemo(() => {
    return matches.filter(match => {
      const skillMatch = skillLevel === SkillLevel.Any || match.skillLevel === skillLevel;
      const locationMatch = location === '' || match.location.toLowerCase().includes(location.toLowerCase());
      const dateMatch = date === '' || match.dateTime.toISOString().slice(0, 10) === date;
      return skillMatch && locationMatch && dateMatch;
    }).sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime());
  }, [matches, skillLevel, location, date]);

  useEffect(() => {
    if (selectedMatch === null && window.innerWidth >= 768 && filteredMatches.length > 0) {
        handleSelectMatch(filteredMatches[0]);
    }
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredMatches, selectedMatch]);
  
  useEffect(() => {
    if (selectedMatch) {
       handleSelectMatch(selectedMatch);
    }
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allPlayers]);

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Header onCreateMatchClick={() => setIsCreateModalOpen(true)} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="md:grid md:grid-cols-12 md:gap-8">
            {/* Match List and Filters */}
            <div className={`md:col-span-5 lg:col-span-4 ${showDetailsMobile ? 'hidden md:block' : 'block'}`}>
                <FilterBar 
                    skillLevel={skillLevel} setSkillLevel={setSkillLevel}
                    location={location} setLocation={setLocation}
                    date={date} setDate={setDate}
                />
                <div className="max-h-[calc(100vh-220px)] overflow-y-auto pr-2">
                    <MatchList 
                        matches={filteredMatches} 
                        onSelectMatch={handleSelectMatch}
                        selectedMatch={selectedMatch}
                    />
                </div>
            </div>

            {/* Match Details */}
            <div className={`md:col-span-7 lg:col-span-8 md:sticky md:top-[88px] h-[calc(100vh-112px)] ${showDetailsMobile ? 'block' : 'hidden md:block'}`}>
                <MatchDetails 
                    match={selectedMatch} 
                    onClose={handleCloseDetails}
                    currentUser={currentUser}
                    onJoinMatch={handleJoinMatch}
                    onLeaveMatch={handleLeaveMatch}
                    onRatePlayer={handleRatePlayer}
                />
            </div>
        </div>
      </main>
      {isCreateModalOpen && (
        <CreateMatchForm 
            onClose={() => setIsCreateModalOpen(false)} 
            onSubmit={handleCreateMatch} 
        />
      )}
    </div>
  );
};

export default App;