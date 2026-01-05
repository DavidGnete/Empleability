"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getCharacters } from "@/services/api";
import { Character } from "@/types";
import CharacterCard from "@/components/feature/CharacterCard";
import LoadingState from "@/components/feature/LoadingState";
import DashboardHeader from "@/components/feature/DashboardHeader";

export default function Home() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getCharacters();
        setCharacters(data.results);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };
    fetchCharacters();
  }, []);

  if (loading) return <LoadingState message="Loading characters..." />;
  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Error</h1>
        <p className="text-gray-600">{error}</p>
      </div>
    </div>
  );
  if (characters.length === 0) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-600 mb-4">No Characters Found</h1>
        <p className="text-gray-500">Try again later.</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen  from-purple-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mb-8">
          <Link
            href="/login"
            className="px-6 py-3 text-black font-medium rounded-lg"
          >
            Login
          </Link>
          <Link
            href="/dashboard"
            className="px-6 py-3 text-black font-medium rounded-lg"
          >
            Dashboard
          </Link>
        </div>

        <DashboardHeader
          title="Rick and Morty Characters"
          subtitle="Explore the multiverse"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
          {characters.map((char) => (
            <CharacterCard
              key={char.id}
              name={char.name}
              status={char.status}
              species={char.species}
              image={char.image}
              onClick={() => console.log(`Clicked on ${char.name}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
