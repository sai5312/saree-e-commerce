import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ShoppingBag, 
  Heart, 
  Star, 
  Truck, 
  Shield, 
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Check,
  Info
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import ProductCard from '../../components/ProductCard';
import { sarees } from '../../utils/mockData';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart, updateQuantity, getItemQuantity, isInCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  useEffect(() => {
    const foundProduct = sarees.find(s => s.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
      setQuantity(getItemQuantity(foundProduct.id) || 1);
    } else {
      navigate('/products');
    }
  }, [id, navigate, getItemQuantity]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-maroon-700"></div>
      </div>
    );
  }

  const handleAddToCart = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (isInCart(product.id)) {
      updateQuantity(product.id, quantity);
    } else {
      addToCart(product.id, quantity);
    }
    
    setIsLoading(false);
    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 2000);
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const relatedProducts = sarees
    .filter(s => s.id !== product.id && (s.fabric === product.fabric || s.occasion === product.occasion))
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <Link to="/" className="hover:text-maroon-700">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-maroon-700">Products</Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              
              {/* Image Navigation */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col space-y-2">
                {discountPercentage > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                    {discountPercentage}% OFF
                  </span>
                )}
                {product.trending && (
                  <span className="bg-gold-500 text-white text-xs font-bold px-2 py-1 rounded">
                    TRENDING
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      index === currentImageIndex ? 'border-maroon-700' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-display font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              
              {/* Rating */}
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={`${
                        i < Math.floor(product.ratings)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {product.ratings} ({product.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-maroon-700">
                  ₹{product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                )}
                {discountPercentage > 0 && (
                  <span className="bg-green-100 text-green-800 text-sm font-semibold px-2 py-1 rounded">
                    Save {discountPercentage}%
                  </span>
                )}
              </div>
            </div>

            {/* Product Tags */}
            <div className="flex flex-wrap gap-2">
              <span className="bg-beige-100 text-beige-800 text-sm px-3 py-1 rounded-full">
                {product.fabric}
              </span>
              <span className="bg-pastel-pink-100 text-pastel-pink-800 text-sm px-3 py-1 rounded-full">
                {product.occasion}
              </span>
              <span className="bg-maroon-100 text-maroon-800 text-sm px-3 py-1 rounded-full">
                {product.color}
              </span>
              {product.blouseIncluded && (
                <span className="bg-gold-100 text-gold-800 text-sm px-3 py-1 rounded-full">
                  Blouse Included
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-4">
              {product.stock > 10 ? (
                <span className="text-green-600 flex items-center">
                  <Check size={16} className="mr-1" />
                  In Stock ({product.stock} available)
                </span>
              ) : product.stock > 0 ? (
                <span className="text-orange-600 flex items-center">
                  <Info size={16} className="mr-1" />
                  Only {product.stock} left in stock
                </span>
              ) : (
                <span className="text-red-600">Out of Stock</span>
              )}
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-900">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => handleQuantityChange(quantity - 1)}
                  disabled={quantity <= 1}
                  className="p-2 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 py-2 text-center min-w-[3rem]">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(quantity + 1)}
                  disabled={quantity >= product.stock}
                  className="p-2 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0 || isLoading}
                className={`w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-lg font-semibold transition-colors ${
                  product.stock === 0
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-maroon-700 hover:bg-maroon-800 text-white'
                }`}
              >
                {isLoading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <>
                    <ShoppingBag size={20} />
                    <span>
                      {isInCart(product.id) ? 'Update Cart' : 'Add to Cart'}
                    </span>
                  </>
                )}
              </button>

              {user && (
                <button className="w-full flex items-center justify-center space-x-2 py-3 px-6 border border-maroon-700 text-maroon-700 hover:bg-maroon-50 rounded-lg font-semibold transition-colors">
                  <Heart size={20} />
                  <span>Add to Wishlist</span>
                </button>
              )}
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Truck size={16} className="text-maroon-700" />
                <span>Free shipping above ₹2,999</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <RotateCcw size={16} className="text-maroon-700" />
                <span>15-day returns</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Shield size={16} className="text-maroon-700" />
                <span>Authentic product</span>
              </div>
            </div>

            {/* Success Message */}
            {showSuccessMessage && (
              <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2">
                <Check size={20} />
                <span>Added to cart successfully!</span>
              </div>
            )}
          </div>
        </div>

        {/* Product Tabs */}
        <div className="mt-16">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              {['description', 'specifications', 'care', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm capitalize transition-colors ${
                    activeTab === tab
                      ? 'border-maroon-700 text-maroon-700'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          <div className="py-8">
            {activeTab === 'description' && (
              <div className="prose prose-sm max-w-none">
                <p className="text-gray-700 leading-relaxed">
                  {product.description}
                </p>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Features:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Premium quality {product.fabric.toLowerCase()} fabric</li>
                      <li>• Perfect for {product.occasion.toLowerCase()} occasions</li>
                      <li>• Available in beautiful {product.color.toLowerCase()} color</li>
                      {product.blouseIncluded && <li>• Matching blouse piece included</li>}
                      <li>• Traditional craftsmanship</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Styling Tips:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Pair with traditional jewelry</li>
                      <li>• Perfect for {product.occasion.toLowerCase()} events</li>
                      <li>• Can be styled in multiple draping styles</li>
                      <li>• Suitable for all body types</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Product Details</h4>
                  <dl className="space-y-3">
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-600">Fabric:</dt>
                      <dd className="text-sm font-medium text-gray-900">{product.fabric}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-600">Occasion:</dt>
                      <dd className="text-sm font-medium text-gray-900">{product.occasion}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-600">Color:</dt>
                      <dd className="text-sm font-medium text-gray-900">{product.color}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-600">Category:</dt>
                      <dd className="text-sm font-medium text-gray-900">{product.category}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-600">Blouse:</dt>
                      <dd className="text-sm font-medium text-gray-900">
                        {product.blouseIncluded ? 'Included' : 'Not Included'}
                      </dd>
                    </div>
                  </dl>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Dimensions</h4>
                  <dl className="space-y-3">
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-600">Length:</dt>
                      <dd className="text-sm font-medium text-gray-900">6.3 meters</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-600">Width:</dt>
                      <dd className="text-sm font-medium text-gray-900">1.15 meters</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-600">Weight:</dt>
                      <dd className="text-sm font-medium text-gray-900">600-800 grams</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-600">Blouse Length:</dt>
                      <dd className="text-sm font-medium text-gray-900">
                        {product.blouseIncluded ? '0.8 meters' : 'N/A'}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            )}

            {activeTab === 'care' && (
              <div className="prose prose-sm max-w-none">
                <h4 className="font-semibold text-gray-900 mb-4">Care Instructions</h4>
                <p className="text-gray-700 mb-4">{product.careInstructions}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">General Care:</h5>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Store in a cool, dry place</li>
                      <li>• Keep away from direct sunlight</li>
                      <li>• Use moth repellents when storing</li>
                      <li>• Fold carefully to avoid creases</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">Cleaning Tips:</h5>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Always check care label first</li>
                      <li>• Test any cleaning solution on a small area</li>
                      <li>• Iron on the reverse side</li>
                      <li>• Professional cleaning recommended for silk</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h4 className="font-semibold text-gray-900">Customer Reviews</h4>
                  <div className="flex items-center space-x-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={`${
                            i < Math.floor(product.ratings)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      {product.ratings} out of 5 ({product.reviews} reviews)
                    </span>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {/* Sample Reviews */}
                  <div className="border-b border-gray-200 pb-6">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={12} className="text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <span className="font-medium text-sm">Priya S.</span>
                      <span className="text-xs text-gray-500">2 weeks ago</span>
                    </div>
                    <p className="text-sm text-gray-700">
                      Beautiful saree with excellent quality fabric. The color is exactly as shown in the pictures. 
                      Received many compliments when I wore it to a wedding. Highly recommended!
                    </p>
                  </div>
                  
                  <div className="border-b border-gray-200 pb-6">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="flex">
                        {[...Array(4)].map((_, i) => (
                          <Star key={i} size={12} className="text-yellow-400 fill-current" />
                        ))}
                        <Star size={12} className="text-gray-300" />
                      </div>
                      <span className="font-medium text-sm">Anita R.</span>
                      <span className="text-xs text-gray-500">1 month ago</span>
                    </div>
                    <p className="text-sm text-gray-700">
                      Good quality saree. The fabric feels premium and the stitching is well done. 
                      Only minor issue was the delivery took a bit longer than expected.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-8">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard 
                  key={relatedProduct.id} 
                  product={relatedProduct} 
                  showQuickView={true}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
