import React from 'react';
import { FilterState } from '../types';
import { providers, types, providerLogos, typeIcons } from '../data/products';

interface FiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

export const Filters: React.FC<FiltersProps> = ({ filters, onFilterChange }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Filtrar productos</h2>
      
      <div className="space-y-8">
        {/* Filtro por Proveedor */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Por Proveedor</h3>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onFilterChange({ ...filters, provider: '' })}
              className={`flex items-center space-x-2 px-4 py-3 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                !filters.provider
                  ? 'border-green-500 bg-green-50 text-green-700 shadow-md'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
              }`}
            >
              <span className="text-lg">🏪</span>
              <span className="font-medium">Todos</span>
            </button>
            
            {providers.map(provider => {
              const logo = providerLogos[provider];
              return (
                <button
                  key={provider}
                  onClick={() => onFilterChange({ ...filters, provider })}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                    filters.provider === provider
                      ? 'border-green-500 bg-green-50 shadow-md'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
                    style={{ 
                      backgroundColor: logo.bgColor, 
                      color: logo.color 
                    }}
                  >
                    {logo.initial}
                  </div>
                  <span className="font-medium text-sm">{provider}</span>
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Filtro por Tipo */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Por Tipo de Prenda</h3>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onFilterChange({ ...filters, type: '' })}
              className={`flex items-center space-x-2 px-4 py-3 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                !filters.type
                  ? 'border-green-500 bg-green-50 text-green-700 shadow-md'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
              }`}
            >
              <span className="text-lg">👕</span>
              <span className="font-medium">Todos</span>
            </button>
            
            {types.map(type => {
              const icon = typeIcons[type];
              return (
                <button
                  key={type}
                  onClick={() => onFilterChange({ ...filters, type })}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                    filters.type === type
                      ? 'border-green-500 bg-green-50 shadow-md'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center text-lg"
                    style={{ backgroundColor: icon.bgColor }}
                  >
                    {icon.emoji}
                  </div>
                  <span className="font-medium capitalize">{type}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      
      {(filters.provider || filters.type) && (
        <div className="mt-6 text-center">
          <button
            onClick={() => onFilterChange({ provider: '', type: '' })}
            className="text-green-600 hover:text-green-800 font-medium transition-colors duration-200 bg-green-50 hover:bg-green-100 px-4 py-2 rounded-lg"
          >
            Limpiar todos los filtros
          </button>
        </div>
      )}
    </div>
  );
};