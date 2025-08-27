import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useKpis } from '../hooks/useData';

interface StockDemandChartProps {
  range: string;
}

export default function StockDemandChart({ range }: StockDemandChartProps) {
  const { kpis, loading, error } = useKpis(range);

  if (loading) {
    return (
      <div className="p-4 bg-white rounded-2xl shadow">
        <div className="text-sm text-gray-500 mb-2">Stock vs Demand</div>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-sky-600 mr-2"></div>
          Loading chart...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-white rounded-2xl shadow">
        <div className="text-sm text-gray-500 mb-2">Stock vs Demand</div>
        <div className="text-red-600 mb-2">
          <strong>Error loading chart data:</strong>
        </div>
        <div className="text-red-600 text-sm">
          {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 bg-white rounded-2xl shadow">
      <div className="text-sm text-gray-500 mb-2">Stock vs Demand</div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={kpis}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="stock" dot={false} />
            <Line type="monotone" dataKey="demand" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
