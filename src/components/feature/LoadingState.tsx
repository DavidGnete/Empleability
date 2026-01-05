// Added: Props for customization
interface LoadingStateProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function LoadingState({ 
  message = 'Loading...', 
  size = 'md' 
}: LoadingStateProps = {}) {
  // Added: Configurable sizes
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-12 w-12',
    lg: 'h-16 w-16',
  };

  return (
    <div className="flex flex-col justify-center items-center h-64 gap-4">
      {/* Updated: Spinner using Tailwind instead of Bootstrap */}
      <div
        className={`${sizeClasses[size]} animate-spin rounded-full border-4 border-gray-300 border-t-blue-600`}
        role="status"
        aria-label="Loading"
      />
      
      {/* Added: Loading message */}
      {message && (
        <p className="text-gray-600 text-sm">
          {message}
        </p>
      )}
      
      {/* Added: Text for screen readers */}
      <span className="sr-only">Loading content</span>
    </div>
  );
}