import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Obtiene datos de serie temporal de Arduino Cloud
 * @param {number} interval - Intervalo en segundos
 * @param {string} from - Fecha inicio ISO 8601
 * @param {string} to - Fecha fin ISO 8601
 * @returns {Promise} Datos de la serie temporal
 */
export const getTimeSeries = async (interval = 60, from = null, to = null) => {
  try {
    const params = { interval };
    
    if (from) params.from = from;
    if (to) params.to = to;
    
    const response = await api.get('/arduino-iot/timeseries', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching timeseries:', error);
    throw error;
  }
};

/**
 * Obtiene información de una propiedad específica
 * @param {string} propertyId - ID de la propiedad (opcional)
 * @returns {Promise} Información de la propiedad
 */
export const getProperty = async (propertyId = null) => {
  try {
    const url = propertyId 
      ? `/arduino-iot/property/${propertyId}`
      : '/arduino-iot/property';
    
    const response = await api.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching property:', error);
    throw error;
  }
};

/**
 * Obtiene todas las propiedades del Thing
 * @returns {Promise} Array de propiedades
 */
export const getAllProperties = async () => {
  try {
    const response = await api.get('/arduino-iot/properties');
    return response.data;
  } catch (error) {
    console.error('Error fetching properties:', error);
    throw error;
  }
};

/**
 * Obtiene datos de la última hora
 * @returns {Promise} Datos de la última hora
 */
export const getLastHourData = async () => {
  const to = new Date().toISOString();
  const from = new Date(Date.now() - 3600000).toISOString();
  return getTimeSeries(60, from, to);
};

/**
 * Obtiene datos de las últimas 24 horas
 * @returns {Promise} Datos de las últimas 24 horas
 */
export const getLast24HoursData = async () => {
  const to = new Date().toISOString();
  const from = new Date(Date.now() - 86400000).toISOString();
  return getTimeSeries(300, from, to); // Intervalo de 5 minutos
};

export default {
  getTimeSeries,
  getProperty,
  getAllProperties,
  getLastHourData,
  getLast24HoursData,
};
