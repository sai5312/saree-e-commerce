import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Grid, List, ChevronDown } from 'lucide-react';
import ProductCard from '../../components/ProductCard';
import FilterSidebar from '../../components/FilterSidebar';
import { sarees, filterOptions } from '../../utils/mockData';

const ProductListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [sortBy, setSortBy] = useState('name');
  const [filters, setFilters] = useState({
    fabrics: [],
    occasions: [],
    colors: [],
    categories: [],
    priceRange: null,
    blouseIncluded: false,
    trending: false,
    featured: false,
    freeShipping: false,
    minRating: null
  });

  // Initialize filters from URL params
  useEffect(() => {
    const newFilters = { ...filters };
    
    // Handle individual filter params
    const fabric = searchParams.get('fabric');
    const occasion = searchParams.get('occasion');
    const color = searchParams.get('color');
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const trending = searchParams.get('trending');
    const search = searchParams.get('search');

    if (fabric) newFilters.fabrics = [fabric];
    if (occasion) newFilters.occasions = [occasion];
    if (color) newFilters.colors = [color];
    if (category) newFilters.categories = [category];
    if (featured === 'true') newFilters.featured = true;
    if (trending === 'true') newFilters.trending = true;

    setFilters(newFilters);
  }, [searchParams]);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...sarees];
    const searchTerm = searchParams.get('search');

    // Apply search filter
    if (searchTerm) {
      const lowerSearchTerm = searchTerm.toLowerCase();
      result = result.filter(product =>
        product.name.toLowerCase().includes(lowerSearchTerm) ||
        product.description.toLowerCase().includes(lowerSearchTerm) ||
        product.fabric.toLowerCase().includes(lowerSearchTerm) ||
        product.occasion.toLowerCase().includes(lowerSearchTerm) ||
        product.color.toLowerCase().includes(lowerSearchTerm) ||
        product.category.toLowerCase().includes(lowerSearchTerm)
      );
    }

    // Apply filters
    if (filters.fabrics.length > 0) {
      result = result.filter(product => filters.fabrics.includes(product.fabric));
    }

    if (filters.occasions.length > 0) {
      result = result.filter(product => filters.occasions.includes(product.occasion));
    }

    if (filters.colors.length > 0) {
      result = result.filter(product => filters.colors.includes(product.color));
    }

    if (filters.categories.length > 0) {
      result = result.filter(product => filters.categories.includes(product.category));
    }

    if (filters.priceRange) {
      const { min, max } = filters.priceRange;
      result = result.filter(product => 
        product.price >= min && (max === Infinity || product.price <= max)
      );
    }

    if (filters.blouseIncluded) {
      result = result.filter(product => product.blouseIncluded);
    }

    if (filters.trending) {
      result = result.filter(product => product.trending);
    }

    if (filters.featured) {
      result = result.filter(product => product.featured);
    }

    if (filters.freeShipping) {
      result = result.filter(product => product.price >= 2999);
    }

    if (filters.minRating) {
      result = result.filter(product => product.ratings >= filters.minRating);
    }

    // Apply sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.ratings - a.ratings;
        case 'newest':
          return b.id - a.id; // Assuming higher ID means newer
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return result;
  }, [sarees, filters, sortBy, searchParams]);

  const handleFilterChange = (filterType, value, checked) => {
    setFilters(prev => {
      const newFilters = { ...prev };
      
      if (filterType === 'priceRange') {
        newFilters.priceRange = value;
      } else if (filterType === 'minRating') {
        newFilters.minRating = value;
      } else if (['blouseIncluded', 'trending', 'featured', 'freeShipping'].includes(filterType)) {
        newFilters[filterType] = checked;
      } else {
        const currentValues = newFilters[filterType] || [];
        if (checked) {
          newFilters[filterType] = [...currentValues, value];
        } else {
          newFilters[filterType] = currentValues.filter(item => item !== value);
        }
      }
      
      return newFilters;
    });
  };

  const clearAllFilters = () => {
    setFilters({
      fabrics: [],
      occasions: [],
      colors: [],
      categories: [],
      priceRange: null,
      blouseIncluded: false,
      trending: false,
      featured: false,
      freeShipping: false,
      minRating: null
    });
    setSearchParams({});
  };

  const sortOptions = [
    { value: 'name', label: 'Name (A-Z)' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Customer Rating' },
    { value: 'newest', label: 'Newest First' }
  ];

  const searchTerm = searchParams.get('search');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-gray-900 mb-4">
            {searchTerm ? `Search Results for "${searchTerm}"` : 'All Sarees'}
          </h1>
          <p className="text-gray-600">
            Discover our complete collection of authentic Indian sarees
          </p>
        </div>

        <div className="flex gap-8">
          {/* Sidebar */}
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={clearAllFilters}
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
            totalProducts={filteredAndSortedProducts.length}
          />

          {/* Main Content */}
          <div className="flex-1">
            {/* Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setIsFilterOpen(true)}
                className="md:hidden flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Filter size={20} />
                <span>Filters</span>
              </button>

              {/* Results Count */}
              <div className="text-sm text-gray-600">
                Showing {filteredAndSortedProducts.length} of {sarees.length} products
              </div>

              <div className="flex items-center gap-4">
                {/* View Mode Toggle */}
                <div className="hidden sm:flex border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-maroon-700 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    <Grid size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-maroon-700 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    <List size={16} />
                  </button>
                </div>

                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500"
                  >
                    {sortOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {filteredAndSortedProducts.length > 0 ? (
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                  : 'grid-cols-1'
              }`}>
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    showQuickView={true}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="mb-4">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm 
                    ? `No products match your search for "${searchTerm}"`
                    : 'No products match your current filters'
                  }
                </p>
                <button
                  onClick={clearAllFilters}
                  className="inline-flex items-center px-4 py-2 bg-maroon-700 text-white rounded-lg hover:bg-maroon-800 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* Load More Button (for pagination simulation) */}
            {filteredAndSortedProducts.length > 0 && filteredAndSortedProducts.length < sarees.length && (
              <div className="text-center mt-12">
                <button className="px-8 py-3 border border-maroon-700 text-maroon-700 rounded-lg hover:bg-maroon-700 hover:text-white transition-colors">
                  Load More Products
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListing;
