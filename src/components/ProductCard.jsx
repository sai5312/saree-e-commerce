import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { 
  Heart, 
  ShoppingBag, 
  Star, 
  Eye,
  Truck,
  Check
} from 'lucide-react';

const ProductCard = ({ product, showQuickView = false }) => {
  const { addToCart, isInCart } = useCart();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    addToCart(product.id);
    setIsLoading(false);
    setShowSuccessMessage(true);
    
    // Hide success message after 2 seconds
    setTimeout(() => setShowSuccessMessage(false), 2000);
  };

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group relative card-gradient hover:shadow-xl transition-all duration-300 overflow-hidden gradient-shadow">
      {/* Product Image */}
      <Link to={`/product/${product.id}`} className="block relative">
        <div className="aspect-[3/4] overflow-hidden bg-gray-100">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col space-y-2">
          {discountPercentage > 0 && (
            <span className="gradient-bg text-white text-xs font-bold px-2 py-1 rounded">
              {discountPercentage}% OFF
            </span>
          )}
          {product.trending && (
            <span className="gradient-bg-light text-maroon-700 text-xs font-bold px-2 py-1 rounded">
              TRENDING
            </span>
          )}
          {product.featured && (
            <span className="gradient-bg text-white text-xs font-bold px-2 py-1 rounded">
              FEATURED
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        {user && (
          <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gray-50 hover:scale-110">
            <Heart size={16} className="text-gray-600 hover:text-red-500 transition-colors duration-200" />
          </button>
        )}

        {/* Quick View Overlay */}
        {showQuickView && (
          <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <button className="bg-white text-maroon-700 px-4 py-2 rounded-md font-semibold flex items-center space-x-2 hover:bg-gray-50 transition-colors">
              <Eye size={16} />
              <span>Quick View</span>
            </button>
          </div>
        )}
      </Link>

      {/* Product Info */}
      <div className="p-4 space-y-3">
        {/* Product Title */}
        <div className="min-h-[2.5rem]">
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-tight">
            <Link to={`/product/${product.id}`} className="hover:text-maroon-700 transition-colors duration-200">
              {product.name}
            </Link>
          </h3>
        </div>

        {/* Rating */}
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={`${
                  i < Math.floor(product.ratings)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
            <span className="text-xs text-gray-600 ml-2">
              {product.ratings} ({product.reviews})
            </span>
          </div>
        </div>

        {/* Fabric and Occasion */}
        <div className="flex flex-wrap gap-2">
          <span className="bg-gradient-to-r from-beige-100 to-beige-200 text-beige-800 text-xs px-2 py-1 rounded-full font-medium">
            {product.fabric}
          </span>
          <span className="bg-gradient-to-r from-pastel-pink-100 to-pastel-pink-200 text-pastel-pink-800 text-xs px-2 py-1 rounded-full font-medium">
            {product.occasion}
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline space-x-2">
          <span className="text-lg font-bold gradient-text">
            ₹{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
          {discountPercentage > 0 && (
            <span className="text-xs text-green-600 font-semibold">
              Save ₹{(product.originalPrice - product.price).toLocaleString()}
            </span>
          )}
        </div>

        {/* Stock and Shipping Status */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center">
            {product.stock > 10 ? (
              <span className="text-green-600 flex items-center font-medium">
                <Check size={12} className="mr-1" />
                In Stock
              </span>
            ) : product.stock > 0 ? (
              <span className="text-orange-600 font-medium">
                Only {product.stock} left
              </span>
            ) : (
              <span className="text-red-600 font-medium">Out of Stock</span>
            )}
          </div>
          {product.price >= 2999 && (
            <div className="flex items-center text-green-600 font-medium">
              <Truck size={12} className="mr-1" />
              Free Shipping
            </div>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0 || isLoading}
          className={`w-full py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-300 flex items-center justify-center space-x-2 mt-4 ${
            product.stock === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : isInCart(product.id)
              ? 'bg-green-600 hover:bg-green-700 text-white shadow-md'
              : 'btn-primary'
          }`}
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          ) : isInCart(product.id) ? (
            <>
              <Check size={16} />
              <span>Added to Cart</span>
            </>
          ) : (
            <>
              <ShoppingBag size={16} />
              <span>Add to Cart</span>
            </>
          )}
        </button>

        {/* Success Message */}
        {showSuccessMessage && (
          <div className="absolute inset-0 bg-white bg-opacity-95 flex items-center justify-center rounded-lg">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Check size={24} className="text-green-600" />
              </div>
              <p className="text-sm font-semibold text-green-600">Added to Cart!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
