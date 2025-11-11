import React from 'react';

interface HeaderProps {
  onCreateMatchClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCreateMatchClick }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.59L7.71 13.3a.996.996 0 111.41-1.41L11 13.17l4.88-4.88a.996.996 0 111.41 1.41L11 17.41z" />
            </svg>
            <h1 className="text-2xl font-bold text-gray-800 ml-2">Football Match Finder Pro</h1>
          </div>
          <div className="flex items-center">
            <button 
              onClick={onCreateMatchClick}
              className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition duration-300 ease-in-out shadow-sm"
            >
              Create Match
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;