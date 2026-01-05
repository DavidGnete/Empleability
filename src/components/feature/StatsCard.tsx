interface StatsCardProps {
  title: string;
  value: number;
  variant?: 'success' | 'danger' | 'warning' | 'default';
}

export default function StatsCard({
  title,
  value,
  variant = 'default',
}: StatsCardProps) {
  // Updated: Bootstrap colors → Tailwind
  const colorMap = {
    success: 'text-green-600',
    danger: 'text-red-600',
    warning: 'text-yellow-600',
    default: 'text-gray-900',
  };

  return (
    // Updated: Bootstrap card → Tailwind classes
    <div className="bg-white text-center p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
      {/* Updated: h6 → h2 */}
      <h2 className="text-lg font-semibold text-gray-600 mb-2">
        {title}
      </h2>
      
      {/* Updated: fw-bold → font-bold */}
      <p className={`text-3xl font-bold ${colorMap[variant]}`}>
        {value}
      </p>
    </div>
  );
}