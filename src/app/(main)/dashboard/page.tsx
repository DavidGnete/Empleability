'use client';

import { useState } from 'react';
import { useCharacters, useFilteredCharacters } from '@/hooks/useCharacters';
import DashboardHeader from '@/components/feature/DashboardHeader';
import FiltersPanel from '@/components/feature/FiltersPanel';
import LoadingState from '@/components/feature/LoadingState';
import StatsCard from '@/components/feature/StatsCard';
import CharacterCard from '@/components/feature/CharacterCard';

export default function DashboardPage() {
  const { characters, loading, error, stats } = useCharacters();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const filteredCharacters = useFilteredCharacters(characters, search, statusFilter);

  if (loading) return <LoadingState />;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className=" bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <DashboardHeader title="Dashboard" subtitle="Personajes de Rick y Morty" />

        {/* Stats Cards Section */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard title="Total" value={stats.total} />
            <div className="bg-white text-center p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Alive</h2>
              <p className="font-semibold text-green-600 text-xl">{stats.alive}</p>
            </div>
            <div className="bg-white text-center p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Dead</h2>
              <p className="font-semibold text-red-600 text-xl">{stats.dead}</p>
            </div>
            <div className="bg-white text-center p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Unknown</h2>
              <p className="font-semibold text-yellow-600 text-xl">{stats.unknown}</p>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="mb-8">
          <FiltersPanel search={search} status={statusFilter} onSearchChange={setSearch} onStatusChange={setStatusFilter} />
        </div>

        {/* Characters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
          {filteredCharacters.map(c => (
            <div key={c.id} className="w-full max-w-sm">
              <CharacterCard {...c} />
            </div>
          ))}
        </div>

        {/* No Results Message */}
        {filteredCharacters.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No hay resultados para tu búsqueda.</p>
          </div>
        )}
      </div>
    </div>
  );
}
