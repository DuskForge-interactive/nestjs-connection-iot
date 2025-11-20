import { Thermometer, Droplets, Wind, Zap } from 'lucide-react';

function PropertyCard({ property }) {
  // Seleccionar icono según el tipo de propiedad
  const getIcon = (name) => {
    const lowerName = name?.toLowerCase() || '';
    
    if (lowerName.includes('temp')) return <Thermometer className="text-blue-600" size={24} />;
    if (lowerName.includes('hum')) return <Droplets className="text-cyan-600" size={24} />;
    if (lowerName.includes('wind') || lowerName.includes('air')) return <Wind className="text-gray-600" size={24} />;
    return <Zap className="text-yellow-600" size={24} />;
  };

  // Formatear valor según el tipo
  const formatValue = (value, type) => {
    if (value === null || value === undefined) return 'N/A';
    
    const lowerType = type?.toLowerCase() || '';
    
    if (lowerType.includes('float') || lowerType.includes('number')) {
      return typeof value === 'number' ? value.toFixed(2) : value;
    }
    
    if (lowerType.includes('bool')) {
      return value ? 'Sí' : 'No';
    }
    
    return value.toString();
  };

  // Obtener unidad según el nombre
  const getUnit = (name) => {
    const lowerName = name?.toLowerCase() || '';
    
    if (lowerName.includes('temp')) return '°C';
    if (lowerName.includes('hum')) return '%';
    if (lowerName.includes('pressure')) return 'hPa';
    if (lowerName.includes('speed')) return 'm/s';
    return '';
  };

  const formattedValue = formatValue(property.last_value, property.type);
  const unit = getUnit(property.name);
  const updatedAt = property.updated_at 
    ? new Date(property.updated_at).toLocaleString('es-ES')
    : 'N/A';

  return (
    <div className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 backdrop-blur-xl border border-cyan-500/20 rounded-xl p-5 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all transform hover:scale-105 hover:border-cyan-500/40">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {getIcon(property.name)}
          <div>
            <h3 className="font-bold text-cyan-300 text-lg">
              {property.name || 'Sin nombre'}
            </h3>
            <p className="text-xs text-slate-400 font-mono uppercase tracking-wider">
              {property.type || 'N/A'}
            </p>
          </div>
        </div>
      </div>
      
      <div className="mt-4">
        <p className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
          {formattedValue} {unit}
        </p>
        <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
          <span className="text-green-400">●</span> {updatedAt}
        </p>
      </div>
      
      <div className="mt-4 pt-3 border-t border-slate-600/50">
        <p className="text-xs text-slate-500 font-mono truncate">
          🔑 {property.id}
        </p>
      </div>
    </div>
  );
}

export default PropertyCard;
