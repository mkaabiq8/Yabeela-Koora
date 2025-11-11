import React, { useState } from 'react';
import { MatchType, SkillLevel } from '../types';
import { XIcon } from './Icon';

export interface FormState {
  title: string;
  location: string;
  date: string;
  time: string;
  playersNeeded: string;
  matchType: MatchType;
  skillLevel: SkillLevel;
  entryFee: string;
}

interface CreateMatchFormProps {
  onClose: () => void;
  onSubmit: (formData: FormState) => void;
}

const CreateMatchForm: React.FC<CreateMatchFormProps> = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState<FormState>({
    title: '',
    location: '',
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    playersNeeded: '10',
    matchType: MatchType.FiveASide,
    skillLevel: SkillLevel.Intermediate,
    entryFee: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const skillLevelOptions = Object.values(SkillLevel).filter(level => level !== SkillLevel.Any);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 animate-fade-in" aria-modal="true" role="dialog">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" role="document">
        <form onSubmit={handleSubmit}>
          <div className="p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">Create a New Match</h2>
              <button
                type="button"
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 rounded-full p-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                aria-label="Close"
              >
                <XIcon className="w-6 h-6" />
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-1">Fill in the details below to schedule your game.</p>
          </div>

          <div className="p-6 space-y-5">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Match Title</label>
              <input type="text" name="title" id="title" value={formData.title} onChange={handleChange} placeholder="e.g., Evening Kickabout" required className="form-input" />
            </div>

            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input type="text" name="location" id="location" value={formData.location} onChange={handleChange} placeholder="e.g., Central Park Pitch A" required className="form-input" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input type="date" name="date" id="date" value={formData.date} onChange={handleChange} required className="form-input" min={new Date().toISOString().split('T')[0]} />
              </div>
              <div>
                <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                <input type="time" name="time" id="time" value={formData.time} onChange={handleChange} required className="form-input" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="matchType" className="block text-sm font-medium text-gray-700 mb-1">Match Type</label>
                <select name="matchType" id="matchType" value={formData.matchType} onChange={handleChange} required className="form-input">
                  {Object.values(MatchType).map(type => <option key={type} value={type}>{type}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="playersNeeded" className="block text-sm font-medium text-gray-700 mb-1">Players Needed</label>
                <select name="playersNeeded" id="playersNeeded" value={formData.playersNeeded} onChange={handleChange} required className="form-input">
                    <option value="10">10 (5v5)</option>
                    <option value="14">14 (7v7)</option>
                    <option value="22">22 (11v11)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div>
                <label htmlFor="skillLevel" className="block text-sm font-medium text-gray-700 mb-1">Skill Level</label>
                <select name="skillLevel" id="skillLevel" value={formData.skillLevel} onChange={handleChange} required className="form-input">
                  {skillLevelOptions.map(level => <option key={level} value={level}>{level}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="entryFee" className="block text-sm font-medium text-gray-700 mb-1">Entry Fee ($)</label>
                <input type="number" name="entryFee" id="entryFee" value={formData.entryFee} onChange={handleChange} placeholder="0 for free" min="0" step="0.50" className="form-input" />
              </div>
            </div>
          </div>

          <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-end items-center space-x-3 sticky bottom-0">
            <button type="button" onClick={onClose} className="bg-white text-gray-700 font-semibold py-2 px-4 rounded-lg border border-gray-300 hover:bg-gray-100 transition duration-300 ease-in-out">
              Cancel
            </button>
            <button type="submit" className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition duration-300 ease-in-out shadow-sm">
              Create Match
            </button>
          </div>
        </form>
      </div>
       <style>{`
          .form-input {
            appearance: none;
            background-color: #fff;
            border-color: #6b7280;
            border-width: 1px;
            border-radius: 0.375rem;
            padding: 0.5rem 0.75rem;
            font-size: 1rem;
            line-height: 1.5rem;
            width: 100%;
          }
          .form-input:focus {
            outline: 2px solid transparent;
            outline-offset: 2px;
            border-color: #10b981;
            box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);
          }
           @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .animate-fade-in {
            animation: fade-in 0.2s ease-out forwards;
          }
        `}</style>
    </div>
  );
};

export default CreateMatchForm;