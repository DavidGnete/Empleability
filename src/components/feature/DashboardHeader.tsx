interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
}

export default function DashboardHeader({
  title,
  subtitle,
}: DashboardHeaderProps) {
  return (
    <header className="mb-6">
      {/* Corretion size of h1 */}
      <h1 className="text-3xl font-bold text-gray-900">
        {title}
      </h1>
      
      {/* correction text of tailwind */}
      {subtitle && (
        <p className="text-gray-600 mt-2">
          {subtitle}
        </p>
      )}
    </header>
  );
}