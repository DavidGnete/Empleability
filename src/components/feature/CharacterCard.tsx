// Complete props interface with all necessary fields
interface CharacterCardProps {
  name: string;
  status: string;
  species: string;
  image: string;
  onClick?: () => void;
}

export default function CharacterCard({ 
  name, 
  status, 
  species, 
  image,
  onClick 
}: CharacterCardProps) {
  // Helper function to get badge color based on status
  const getStatusColor = (status: string): string => {
    if (status === 'Alive') return 'bg-green-100 text-green-800';
    if (status === 'Dead') return 'bg-red-100 text-red-800';
    return 'bg-gray-100 text-gray-800';
  };

  // Function to translate status to Spanish
  const translateStatus = (status: string): string => {
    if (status === 'Alive') return 'Vivo';
    if (status === 'Dead') return 'Muerto';
    if (status === 'unknown') return 'Desconocido';
    return status;
  };

  return (
    <article
      className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow ${
        onClick ? 'cursor-pointer' : ''
      }`}
      onClick={onClick}
    >
      {/* Optimized image (ready for next/image if needed) */}
      <img
        src={image}
        alt={`${name} - ${species}`}
        className="w-full h-48 object-cover"
      />
      
      {/* Structured content with Tailwind styles */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">
          {name}
        </h2>
        
        <div className="space-y-2">
          {/* Badge with translated status */}
          <span
            className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(
              status
            )}`}
          >
            {translateStatus(status)}
          </span>
          
          {/* Added species information */}
          <p className="text-sm text-gray-600">
            Especie: <span className="font-medium">{species}</span>
          </p>
        </div>
      </div>
    </article>
  );
}
