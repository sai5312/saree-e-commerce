import React, { useState } from 'react';
import { ChevronDown, ChevronUp, X, Filter } from 'lucide-react';
import { filterOptions } from '../utils/mockData';

const FilterSidebar = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  isOpen, 
  onClose,
  totalProducts = 0 
}) => {
  const [expandedSections, setExpandedSections] = useState({
    fabric: true,
    occasion: true,
    color: true,
    price: true,
    category: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleFilterChange = (filterType, value, checked) => {
    onFilterChange(filterType, value, checked);
  };

  const handlePriceRangeChange = (range) => {
    onFilterChange('priceRange', range);
  };

  const hasActiveFilters = Object.values(filters).some(filter => {
    if (Array.isArray(filter)) return filter.length > 0;
    return filter !== null && filter !== undefined;
  });

  const FilterSection = ({ title, type, options, isExpanded, onToggle }) => (
    <div className="border-b border-gray-200 pb-4 mb-4">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left font-semibold text-gray-900 mb-3"
      >
        <span>{title}</span>
        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      
      {isExpanded && (
        <div className="space-y-2">
          {options.map((option) => {
            const value = typeof option === 'string' ? option : option.label;
            const isChecked = filters[type]?.includes(option) || 
                            filters[type]?.includes(value) ||
                            (type === 'priceRange' && filters.priceRange === option);
            
            return (
              <label key={value} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type={type === 'priceRange' ? 'radio' : 'checkbox'}
                  name={type === 'priceRange' ? 'priceRange' : undefined}
                  checked={isChecked}
                  onChange={(e) => {
                    if (type === 'priceRange') {
                      handlePriceRangeChange(option);
                    } else {
                      handleFilterChange(type, option, e.target.checked);
                    }
                  }}
                  className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
                />
                <span className="text-sm text-gray-700">{value}</span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );

  const sidebarContent = (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Filter size={20} className="text-maroon-700" />
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">
            {totalProducts} products
          </span>
          {isOpen && (
            <button
              onClick={onClose}
              className="md:hidden p-1 hover:bg-gray-100 rounded"
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <button
          onClick={onClearFilters}
          className="w-full text-sm text-maroon-700 hover:text-maroon-800 font-medium border border-maroon-300 hover:border-maroon-400 py-2 px-3 rounded-md transition-colors"
        >
          Clear All Filters
        </button>
      )}

      {/* Fabric Filter */}
      <FilterSection
        title="Fabric"
        type="fabrics"
        options={filterOptions.fabrics}
        isExpanded={expandedSections.fabric}
        onToggle={() => toggleSection('fabric')}
      />

      {/* Occasion Filter */}
      <FilterSection
        title="Occasion"
        type="occasions"
        options={filterOptions.occasions}
        isExpanded={expandedSections.occasion}
        onToggle={() => toggleSection('occasion')}
      />

      {/* Color Filter */}
      <FilterSection
        title="Color"
        type="colors"
        options={filterOptions.colors}
        isExpanded={expandedSections.color}
        onToggle={() => toggleSection('color')}
      />

      {/* Category Filter */}
      <FilterSection
        title="Category"
        type="categories"
        options={filterOptions.categories}
        isExpanded={expandedSections.category}
        onToggle={() => toggleSection('category')}
      />

      {/* Price Range Filter */}
      <FilterSection
        title="Price Range"
        type="priceRange"
        options={filterOptions.priceRanges}
        isExpanded={expandedSections.price}
        onToggle={() => toggleSection('price')}
      />

      {/* Additional Filters */}
      <div className="border-b border-gray-200 pb-4 mb-4">
        <h3 className="font-semibold text-gray-900 mb-3">More Filters</h3>
        <div className="space-y-2">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.blouseIncluded || false}
              onChange={(e) => handleFilterChange('blouseIncluded', true, e.target.checked)}
              className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
            />
            <span className="text-sm text-gray-700">Blouse Included</span>
          </label>
          
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.trending || false}
              onChange={(e) => handleFilterChange('trending', true, e.target.checked)}
              className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
            />
            <span className="text-sm text-gray-700">Trending</span>
          </label>
          
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.featured || false}
              onChange={(e) => handleFilterChange('featured', true, e.target.checked)}
              className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
            />
            <span className="text-sm text-gray-700">Featured</span>
          </label>
          
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.freeShipping || false}
              onChange={(e) => handleFilterChange('freeShipping', true, e.target.checked)}
              className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
            />
            <span className="text-sm text-gray-700">Free Shipping</span>
          </label>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="border-b border-gray-200 pb-4 mb-4">
        <h3 className="font-semibold text-gray-900 mb-3">Minimum Rating</h3>
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rating) => (
            <label key={rating} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="minRating"
                checked={filters.minRating === rating}
                onChange={() => handleFilterChange('minRating', rating)}
                className="border-gray-300 text-maroon-600 focus:ring-maroon-500"
              />
              <div className="flex items-center space-x-1">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-sm ${
                        i < rating ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-gray-700">& up</span>
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  // Mobile Overlay
  if (isOpen) {
    return (
      <>
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" onClick={onClose} />
        <div className="fixed left-0 top-0 h-full w-80 bg-white z-50 md:hidden overflow-y-auto">
          <div className="p-4">
            {sidebarContent}
          </div>
        </div>
      </>
    );
  }

  // Desktop Sidebar
  return (
    <div className="hidden md:block w-64 bg-white rounded-lg shadow-md p-4 h-fit sticky top-24">
      {sidebarContent}
    </div>
  );
};

export default FilterSidebar;
