import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function TemperatureChart({ data }) {
  // Formatear datos para Recharts
  const formattedData = data.map(item => ({
    time: new Date(item.time).toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit' 
    }),
    temperatura: parseFloat(item.value.toFixed(2)),
    fullTime: new Date(item.time).toLocaleString('es-ES'),
  }));

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-4 rounded-xl shadow-2xl border border-cyan-500/50 backdrop-blur-xl">
          <p className="text-cyan-300 text-sm mb-1 font-mono">{payload[0].payload.fullTime}</p>
          <p className="text-cyan-400 font-bold text-xl">
            🌡️ {payload[0].value}°C
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart
        data={formattedData}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
        <XAxis 
          dataKey="time" 
          stroke="#94a3b8"
          style={{ fontSize: '12px', fill: '#94a3b8' }}
        />
        <YAxis 
          stroke="#94a3b8"
          style={{ fontSize: '12px', fill: '#94a3b8' }}
          label={{ value: '🌡️ Temperatura (°C)', angle: -90, position: 'insideLeft', fill: '#94a3b8' }}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ color: '#94a3b8' }} />
        <Line 
          type="monotone" 
          dataKey="temperatura" 
          stroke="url(#colorGradient)" 
          strokeWidth={3}
          dot={{ fill: '#22d3ee', r: 5, strokeWidth: 2, stroke: '#0891b2' }}
          activeDot={{ r: 8, fill: '#06b6d4', stroke: '#0891b2', strokeWidth: 2 }}
          name="🌡️ Temperatura (°C)"
        />
        <defs>
          <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </LineChart>
    </ResponsiveContainer>
  );
}

export default TemperatureChart;
