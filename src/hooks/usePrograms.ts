import { useState } from 'react';
import { Program } from '../navigation/types';
import { PROGRAMS } from '../data/programs';

export const usePrograms = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPrograms, setFilteredPrograms] = useState<Program[]>(PROGRAMS);

  const updateSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredPrograms(PROGRAMS);
    } else {
      const lowerQuery = query.toLowerCase();
      const filtered = PROGRAMS.filter(
        (program) =>
          program.university.toLowerCase().includes(lowerQuery) ||
          program.country.toLowerCase().includes(lowerQuery) ||
          program.description.toLowerCase().includes(lowerQuery)
      );
      setFilteredPrograms(filtered);
    }
  };

  return {
    programs: filteredPrograms,
    searchQuery,
    updateSearch,
  };
};

