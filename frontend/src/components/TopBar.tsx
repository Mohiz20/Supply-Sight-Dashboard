interface TopBarProps {
  range: string;
  setRange: (range: string) => void;
}

export default function TopBar({ range, setRange }: TopBarProps) {
  const timeRangeOptions = ['7d', '14d', '30d'];

  return (
    <header className="sticky top-0 z-10 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-xl font-semibold">
          <span className="text-sky-600">Supply</span>
          <span className="text-gray-800">Sight</span>
        </div>
        <div className="flex gap-2">
          {timeRangeOptions.map(option => (
            <button 
              key={option}
              onClick={() => setRange(option)}
              className={`px-3 py-1 rounded-full border ${
                range === option 
                  ? 'bg-sky-600 text-white border-sky-600' 
                  : 'bg-white hover:bg-gray-100'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
