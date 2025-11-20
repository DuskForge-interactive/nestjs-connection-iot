import { useState, useEffect } from 'react';
import { RefreshCw, Thermometer, Activity, Clock } from 'lucide-react';
import TemperatureChart from './TemperatureChart';
import PropertyCard from './PropertyCard';
import { getLastHourData, getAllProperties } from '../services/arduinoApi';

function Dashboard() {
  const [timeSeriesData, setTimeSeriesData] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Obtener datos de serie temporal
      const timeSeriesResponse = await getLastHourData();
      setTimeSeriesData(timeSeriesResponse.data || []);

      // Obtener todas las propiedades
      const propertiesResponse = await getAllProperties();
      setProperties(propertiesResponse || []);

      setLastUpdate(new Date());
    } catch (err) {
      setError(err.message || 'Error al cargar los datos');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Auto-refresh cada 30 segundos
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      fetchData();
    }, 30000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const handleRefresh = () => {
    fetchData();
  };

  const toggleAutoRefresh = () => {
    setAutoRefresh(!autoRefresh);
  };

  // Calcular estadísticas
  const stats = {
    current: timeSeriesData.length > 0 
      ? timeSeriesData[timeSeriesData.length - 1]?.value 
      : null,
    average: timeSeriesData.length > 0
      ? (timeSeriesData.reduce((sum, item) => sum + item.value, 0) / timeSeriesData.length).toFixed(2)
      : null,
    min: timeSeriesData.length > 0
      ? Math.min(...timeSeriesData.map(item => item.value)).toFixed(2)
      : null,
    max: timeSeriesData.length > 0
      ? Math.max(...timeSeriesData.map(item => item.value)).toFixed(2)
      : null,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-cyan-500/20 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent flex items-center gap-3">
                <Thermometer className="text-cyan-400 animate-pulse" size={40} />
                Arduino IoT Dashboard
              </h1>
              <p className="text-cyan-300/80 mt-2 text-lg font-light">
                🤖 Monitoreo en tiempo real con IA • Datos en vivo desde la nube
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              {lastUpdate && (
                <div className="text-sm text-cyan-400/70 flex items-center gap-2 bg-slate-800/50 px-3 py-2 rounded-lg border border-cyan-500/20">
                  <Clock size={16} className="text-cyan-400" />
                  <span className="font-mono">{lastUpdate.toLocaleTimeString()}</span>
                </div>
              )}
              
              <button
                onClick={toggleAutoRefresh}
                className={`px-5 py-2 rounded-lg font-semibold transition-all transform hover:scale-105 ${
                  autoRefresh
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/50'
                    : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                }`}
              >
                🔄 Auto-refresh: {autoRefresh ? 'ON' : 'OFF'}
              </button>
              
              <button
                onClick={handleRefresh}
                disabled={loading}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all transform hover:scale-105 flex items-center gap-2 disabled:opacity-50 shadow-lg shadow-cyan-500/50"
              >
                <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                Actualizar
              </button>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-gradient-to-r from-red-900/50 to-red-800/50 border border-red-500/50 text-red-300 px-6 py-4 rounded-xl mb-6 backdrop-blur-sm">
            <strong className="text-red-400">⚠️ Error:</strong> {error}
          </div>
        )}

        {/* Loading State */}
        {loading && !timeSeriesData.length && (
          <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-cyan-500/20 p-12 text-center">
            <RefreshCw className="animate-spin mx-auto text-cyan-400 mb-4" size={48} />
            <p className="text-cyan-300 text-lg font-light">⚡ Cargando datos desde la nube...</p>
          </div>
        )}

        {/* Stats Cards */}
        {!loading && timeSeriesData.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/40 backdrop-blur-xl rounded-2xl shadow-2xl border border-blue-500/30 p-6 transform hover:scale-105 transition-all hover:shadow-blue-500/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-300 text-sm font-semibold uppercase tracking-wider">🌡️ Actual</p>
                  <p className="text-4xl font-bold text-blue-400 mt-2">
                    {stats.current?.toFixed(2)}°C
                  </p>
                </div>
                <Thermometer className="text-blue-400 animate-pulse" size={48} />
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-900/40 to-emerald-800/40 backdrop-blur-xl rounded-2xl shadow-2xl border border-green-500/30 p-6 transform hover:scale-105 transition-all hover:shadow-green-500/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-300 text-sm font-semibold uppercase tracking-wider">📊 Promedio</p>
                  <p className="text-4xl font-bold text-green-400 mt-2">
                    {stats.average}°C
                  </p>
                </div>
                <Activity className="text-green-400" size={48} />
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-900/40 to-cyan-800/40 backdrop-blur-xl rounded-2xl shadow-2xl border border-cyan-500/30 p-6 transform hover:scale-105 transition-all hover:shadow-cyan-500/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-cyan-300 text-sm font-semibold uppercase tracking-wider">❄️ Mínima</p>
                  <p className="text-4xl font-bold text-cyan-400 mt-2">
                    {stats.min}°C
                  </p>
                </div>
                <Thermometer className="text-cyan-400" size={48} />
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-900/40 to-orange-800/40 backdrop-blur-xl rounded-2xl shadow-2xl border border-red-500/30 p-6 transform hover:scale-105 transition-all hover:shadow-red-500/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-300 text-sm font-semibold uppercase tracking-wider">🔥 Máxima</p>
                  <p className="text-4xl font-bold text-red-400 mt-2">
                    {stats.max}°C
                  </p>
                </div>
                <Thermometer className="text-red-400" size={48} />
              </div>
            </div>
          </div>
        )}

        {/* Temperature Chart */}
        {!loading && timeSeriesData.length > 0 && (
          <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-purple-500/20 p-6 mb-6">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6 flex items-center gap-2">
              📈 Temperatura - Última Hora
            </h2>
            <TemperatureChart data={timeSeriesData} />
          </div>
        )}

        {/* Properties Grid */}
        {!loading && properties.length > 0 && (
          <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-indigo-500/20 p-6">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent mb-6 flex items-center gap-2">
              🔌 Propiedades del Dispositivo IoT
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        )}

        {/* No Data Message */}
        {!loading && !error && timeSeriesData.length === 0 && (
          <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-cyan-500/20 p-12 text-center">
            <Activity className="mx-auto text-cyan-400 mb-4" size={48} />
            <p className="text-cyan-300 text-lg">
              ⚠️ No hay datos disponibles
            </p>
            <button
              onClick={handleRefresh}
              className="mt-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg shadow-cyan-500/50"
            >
              🔄 Intentar de nuevo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
