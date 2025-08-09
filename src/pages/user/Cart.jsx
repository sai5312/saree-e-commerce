import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Minus, 
  Plus, 
  Trash2, 
  ShoppingBag, 
  ArrowLeft, 
  Truck,
  Tag,
  Gift
} from 'lucide-react';
import { ConfirmationModal } from '../../components/Modal';

const Cart = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    getCartTotal, 
    clearCart 
  } = useCart();
  
  const [showClearModal, setShowClearModal] = useState(false);
  const [removingItemId, setRemovingItemId] = useState(null);

  const subtotal = getCartTotal();
  const shipping = subtotal >= 2999 ? 0 : 99;
  const tax = Math.round(subtotal * 0.18); // 18% GST
  const total = subtotal + shipping + tax;

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      setRemovingItemId(productId);
      setTimeout(() => {
        removeFromCart(productId);
        setRemovingItemId(null);
      }, 300);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleRemoveItem = (productId) => {
    setRemovingItemId(productId);
    setTimeout(() => {
      removeFromCart(productId);
      setRemovingItemId(null);
    }, 300);
  };

  const handleClearCart = () => {
    clearCart();
    setShowClearModal(false);
  };

  const handleCheckout = () => {
    if (!user) {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <ShoppingBag size={64} className="mx-auto text-gray-400 mb-4" />
              <h1 className="text-3xl font-display font-bold text-gray-900 mb-4">
                Your cart is empty
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Looks like you haven't added any sarees to your cart yet.
              </p>
            </div>
            
            <div className="space-y-4">
              <Link
                to="/products"
                className="inline-flex items-center px-6 py-3 bg-maroon-700 hover:bg-maroon-800 text-white font-semibold rounded-lg transition-colors"
              >
                Continue Shopping
              </Link>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
                <Link
                  to="/products?featured=true"
                  className="group p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="text-center">
                    <div className="w-12 h-12 bg-maroon-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Tag className="text-maroon-700" size={20} />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Featured Sarees</h3>
                    <p className="text-sm text-gray-600">Handpicked collection</p>
                  </div>
                </Link>
                
                <Link
                  to="/products?trending=true"
                  className="group p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Gift className="text-gold-700" size={20} />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Trending Now</h3>
                    <p className="text-sm text-gray-600">What's popular</p>
                  </div>
                </Link>
                
                <Link
                  to="/products?occasion=Wedding"
                  className="group p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="text-center">
                    <div className="w-12 h-12 bg-pastel-pink-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <ShoppingBag className="text-pastel-pink-700" size={20} />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Wedding Collection</h3>
                    <p className="text-sm text-gray-600">Special occasions</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-900">
              Shopping Cart
            </h1>
            <p className="text-gray-600 mt-2">
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link
              to="/products"
              className="inline-flex items-center text-maroon-700 hover:text-maroon-800 font-medium"
            >
              <ArrowLeft size={16} className="mr-1" />
              Continue Shopping
            </Link>
            
            <button
              onClick={() => setShowClearModal(true)}
              className="text-gray-500 hover:text-red-600 text-sm font-medium transition-colors"
            >
              Clear Cart
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className={`bg-white rounded-lg shadow-md p-6 transition-all duration-300 ${
                  removingItemId === item.id ? 'opacity-50 scale-95' : ''
                }`}
              >
                <div className="flex items-start space-x-4">
                  {/* Product Image */}
                  <Link to={`/product/${item.id}`} className="flex-shrink-0">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-24 h-32 object-cover rounded-md"
                    />
                  </Link>
                  
                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.id}`}
                      className="text-lg font-semibold text-gray-900 hover:text-maroon-700 transition-colors line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="bg-beige-100 text-beige-800 text-xs px-2 py-1 rounded">
                        {item.fabric}
                      </span>
                      <span className="bg-pastel-pink-100 text-pastel-pink-800 text-xs px-2 py-1 rounded">
                        {item.occasion}
                      </span>
                      <span className="bg-maroon-100 text-maroon-800 text-xs px-2 py-1 rounded">
                        {item.color}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      {/* Price */}
                      <div className="flex items-center space-x-2">
                        <span className="text-xl font-bold text-maroon-700">
                          ₹{item.price.toLocaleString()}
                        </span>
                        {item.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">
                            ₹{item.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            className="p-2 hover:bg-gray-50 transition-colors"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="px-4 py-2 text-center min-w-[3rem]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.stock}
                            className="p-2 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    
                    {/* Stock Warning */}
                    {item.quantity >= item.stock && (
                      <p className="text-sm text-orange-600 mt-2">
                        Maximum available quantity reached
                      </p>
                    )}
                    
                    {/* Subtotal */}
                    <div className="text-right mt-2">
                      <span className="text-sm text-gray-600">
                        Subtotal: ₹{(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Order Summary
              </h2>
              
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)
                  </span>
                  <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      `₹${shipping}`
                    )}
                  </span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">GST (18%)</span>
                  <span className="font-medium">₹{tax.toLocaleString()}</span>
                </div>
                
                {shipping > 0 && (
                  <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
                    <div className="flex items-center text-sm text-blue-800">
                      <Truck size={16} className="mr-2" />
                      <span>
                        Add ₹{(2999 - subtotal).toLocaleString()} more for free shipping
                      </span>
                    </div>
                  </div>
                )}
                
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span className="text-maroon-700">₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={handleCheckout}
                className="w-full mt-6 bg-maroon-700 hover:bg-maroon-800 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                {user ? 'Proceed to Checkout' : 'Login to Checkout'}
              </button>
              
              {!user && (
                <p className="text-sm text-gray-600 text-center mt-3">
                  You'll be redirected to login first
                </p>
              )}
              
              {/* Security Badge */}
              <div className="mt-6 text-center">
                <div className="inline-flex items-center text-sm text-gray-600">
                  <div className="w-4 h-4 bg-green-500 rounded-full mr-2"></div>
                  Secure checkout with SSL encryption
                </div>
              </div>
              
              {/* Continue Shopping */}
              <div className="mt-4 text-center">
                <Link
                  to="/products"
                  className="text-sm text-maroon-700 hover:text-maroon-800 font-medium"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Recently Viewed or Recommendations */}
        <div className="mt-16">
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
            You might also like
          </h2>
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">
              Check out our featured collection while you're here
            </p>
            <Link
              to="/products?featured=true"
              className="inline-flex items-center px-6 py-3 border border-maroon-700 text-maroon-700 hover:bg-maroon-700 hover:text-white font-semibold rounded-lg transition-colors"
            >
              View Featured Sarees
            </Link>
          </div>
        </div>

        {/* Clear Cart Confirmation Modal */}
        <ConfirmationModal
          isOpen={showClearModal}
          onClose={() => setShowClearModal(false)}
          onConfirm={handleClearCart}
          title="Clear Cart"
          message="Are you sure you want to remove all items from your cart? This action cannot be undone."
          confirmText="Clear Cart"
          cancelText="Keep Items"
          variant="warning"
        />
      </div>
    </div>
  );
};

export default Cart;
