import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import FormInput, { FormSelect, FormTextarea } from '../../components/FormInput';
import { 
  CreditCard, 
  Truck, 
  MapPin, 
  Phone, 
  Mail, 
  User,
  Lock,
  CheckCircle,
  ArrowLeft
} from 'lucide-react';

const Checkout = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cartItems, getCartTotal, clearCart } = useCart();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  
  const [shippingInfo, setShippingInfo] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: '',
    state: '',
    pincode: '',
    instructions: ''
  });
  
  const [paymentInfo, setPaymentInfo] = useState({
    method: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: '',
    upiId: ''
  });
  
  const [errors, setErrors] = useState({});

  const subtotal = getCartTotal();
  const shipping = subtotal >= 2999 ? 0 : 99;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax;

  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentInfo(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateShipping = () => {
    const newErrors = {};
    
    if (!shippingInfo.name.trim()) newErrors.name = 'Name is required';
    if (!shippingInfo.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(shippingInfo.email)) newErrors.email = 'Invalid email';
    if (!shippingInfo.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!shippingInfo.address.trim()) newErrors.address = 'Address is required';
    if (!shippingInfo.city.trim()) newErrors.city = 'City is required';
    if (!shippingInfo.state.trim()) newErrors.state = 'State is required';
    if (!shippingInfo.pincode.trim()) newErrors.pincode = 'Pincode is required';
    else if (!/^\d{6}$/.test(shippingInfo.pincode)) newErrors.pincode = 'Invalid pincode';
    
    return newErrors;
  };

  const validatePayment = () => {
    const newErrors = {};
    
    if (paymentInfo.method === 'card') {
      if (!paymentInfo.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
      else if (!/^\d{16}$/.test(paymentInfo.cardNumber.replace(/\s/g, ''))) newErrors.cardNumber = 'Invalid card number';
      if (!paymentInfo.expiryDate.trim()) newErrors.expiryDate = 'Expiry date is required';
      if (!paymentInfo.cvv.trim()) newErrors.cvv = 'CVV is required';
      else if (!/^\d{3,4}$/.test(paymentInfo.cvv)) newErrors.cvv = 'Invalid CVV';
      if (!paymentInfo.nameOnCard.trim()) newErrors.nameOnCard = 'Name on card is required';
    } else if (paymentInfo.method === 'upi') {
      if (!paymentInfo.upiId.trim()) newErrors.upiId = 'UPI ID is required';
      else if (!/^[\w.-]+@[\w.-]+$/.test(paymentInfo.upiId)) newErrors.upiId = 'Invalid UPI ID';
    }
    
    return newErrors;
  };

  const handleStepNext = () => {
    if (currentStep === 1) {
      const shippingErrors = validateShipping();
      if (Object.keys(shippingErrors).length > 0) {
        setErrors(shippingErrors);
        return;
      }
      setErrors({});
      setCurrentStep(2);
    } else if (currentStep === 2) {
      const paymentErrors = validatePayment();
      if (Object.keys(paymentErrors).length > 0) {
        setErrors(paymentErrors);
        return;
      }
      setErrors({});
      setCurrentStep(3);
    }
  };

  const handleStepBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setErrors({});
    }
  };

  const handlePlaceOrder = async () => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate order ID
      const newOrderId = `ORD${Date.now()}`;
      setOrderId(newOrderId);
      
      // Clear cart and show success
      clearCart();
      setOrderPlaced(true);
    } catch (error) {
      setErrors({ submit: 'Failed to place order. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  if (cartItems.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="mb-6">
              <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
              <h1 className="text-3xl font-display font-bold text-gray-900 mb-4">
                Order Placed Successfully!
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                Thank you for your purchase. Your order has been confirmed.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Order ID:</span>
                  <p className="font-semibold">{orderId}</p>
                </div>
                <div>
                  <span className="text-gray-600">Total Amount:</span>
                  <p className="font-semibold">₹{total.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-gray-600">Delivery Address:</span>
                  <p className="font-semibold">{shippingInfo.address}</p>
                </div>
                <div>
                  <span className="text-gray-600">Payment Method:</span>
                  <p className="font-semibold capitalize">{paymentInfo.method}</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <button
                onClick={() => navigate('/orders')}
                className="w-full bg-maroon-700 hover:bg-maroon-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Track Your Order
              </button>
              
              <button
                onClick={() => navigate('/products')}
                className="w-full border border-maroon-700 text-maroon-700 hover:bg-maroon-50 font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Continue Shopping
              </button>
            </div>
            
            <p className="text-sm text-gray-600 mt-6">
              You will receive a confirmation email shortly with your order details.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const steps = [
    { number: 1, title: 'Shipping', icon: Truck },
    { number: 2, title: 'Payment', icon: CreditCard },
    { number: 3, title: 'Review', icon: CheckCircle }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-900">
              Checkout
            </h1>
            <p className="text-gray-600 mt-2">
              Complete your order in {steps.length} easy steps
            </p>
          </div>
          
          <button
            onClick={() => navigate('/cart')}
            className="inline-flex items-center text-maroon-700 hover:text-maroon-800 font-medium"
          >
            <ArrowLeft size={16} className="mr-1" />
            Back to Cart
          </button>
        </div>

        {/* Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    currentStep >= step.number 
                      ? 'bg-maroon-700 border-maroon-700 text-white' 
                      : 'border-gray-300 text-gray-400'
                  }`}>
                    {currentStep > step.number ? (
                      <CheckCircle size={20} />
                    ) : (
                      <Icon size={20} />
                    )}
                  </div>
                  <span className={`ml-2 text-sm font-medium ${
                    currentStep >= step.number ? 'text-maroon-700' : 'text-gray-400'
                  }`}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 mx-4 ${
                      currentStep > step.number ? 'bg-maroon-700' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Step 1: Shipping Information */}
            {currentStep === 1 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  Shipping Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormInput
                    label="Full Name"
                    name="name"
                    value={shippingInfo.name}
                    onChange={handleShippingChange}
                    required
                    icon={User}
                    error={errors.name}
                  />
                  
                  <FormInput
                    label="Email"
                    type="email"
                    name="email"
                    value={shippingInfo.email}
                    onChange={handleShippingChange}
                    required
                    icon={Mail}
                    error={errors.email}
                  />
                  
                  <FormInput
                    label="Phone Number"
                    type="tel"
                    name="phone"
                    value={shippingInfo.phone}
                    onChange={handleShippingChange}
                    required
                    icon={Phone}
                    error={errors.phone}
                  />
                  
                  <FormInput
                    label="Pincode"
                    name="pincode"
                    value={shippingInfo.pincode}
                    onChange={handleShippingChange}
                    required
                    placeholder="110001"
                    error={errors.pincode}
                  />
                  
                  <div className="md:col-span-2">
                    <FormTextarea
                      label="Address"
                      name="address"
                      value={shippingInfo.address}
                      onChange={handleShippingChange}
                      required
                      rows={3}
                      placeholder="House number, building name, area, landmark"
                      error={errors.address}
                    />
                  </div>
                  
                  <FormInput
                    label="City"
                    name="city"
                    value={shippingInfo.city}
                    onChange={handleShippingChange}
                    required
                    icon={MapPin}
                    error={errors.city}
                  />
                  
                  <FormSelect
                    label="State"
                    name="state"
                    value={shippingInfo.state}
                    onChange={handleShippingChange}
                    required
                    options={[
                      'Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Gujarat',
                      'Rajasthan', 'Punjab', 'Haryana', 'Uttar Pradesh', 'West Bengal'
                    ]}
                    error={errors.state}
                  />
                  
                  <div className="md:col-span-2">
                    <FormTextarea
                      label="Delivery Instructions (Optional)"
                      name="instructions"
                      value={shippingInfo.instructions}
                      onChange={handleShippingChange}
                      rows={2}
                      placeholder="Any specific delivery instructions"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Payment Information */}
            {currentStep === 2 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  Payment Information
                </h2>
                
                {/* Payment Method Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className="relative">
                      <input
                        type="radio"
                        name="method"
                        value="card"
                        checked={paymentInfo.method === 'card'}
                        onChange={handlePaymentChange}
                        className="sr-only"
                      />
                      <div className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                        paymentInfo.method === 'card' 
                          ? 'border-maroon-700 bg-maroon-50' 
                          : 'border-gray-300 hover:border-gray-400'
                      }`}>
                        <CreditCard className="mx-auto mb-2" size={24} />
                        <p className="text-center font-medium">Credit/Debit Card</p>
                      </div>
                    </label>
                    
                    <label className="relative">
                      <input
                        type="radio"
                        name="method"
                        value="upi"
                        checked={paymentInfo.method === 'upi'}
                        onChange={handlePaymentChange}
                        className="sr-only"
                      />
                      <div className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                        paymentInfo.method === 'upi' 
                          ? 'border-maroon-700 bg-maroon-50' 
                          : 'border-gray-300 hover:border-gray-400'
                      }`}>
                        <Phone className="mx-auto mb-2" size={24} />
                        <p className="text-center font-medium">UPI</p>
                      </div>
                    </label>
                    
                    <label className="relative">
                      <input
                        type="radio"
                        name="method"
                        value="cod"
                        checked={paymentInfo.method === 'cod'}
                        onChange={handlePaymentChange}
                        className="sr-only"
                      />
                      <div className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                        paymentInfo.method === 'cod' 
                          ? 'border-maroon-700 bg-maroon-50' 
                          : 'border-gray-300 hover:border-gray-400'
                      }`}>
                        <Truck className="mx-auto mb-2" size={24} />
                        <p className="text-center font-medium">Cash on Delivery</p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Card Details */}
                {paymentInfo.method === 'card' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <FormInput
                        label="Card Number"
                        name="cardNumber"
                        value={paymentInfo.cardNumber}
                        onChange={handlePaymentChange}
                        required
                        placeholder="1234 5678 9012 3456"
                        icon={CreditCard}
                        error={errors.cardNumber}
                      />
                    </div>
                    
                    <FormInput
                      label="Expiry Date"
                      name="expiryDate"
                      value={paymentInfo.expiryDate}
                      onChange={handlePaymentChange}
                      required
                      placeholder="MM/YY"
                      error={errors.expiryDate}
                    />
                    
                    <FormInput
                      label="CVV"
                      name="cvv"
                      value={paymentInfo.cvv}
                      onChange={handlePaymentChange}
                      required
                      placeholder="123"
                      icon={Lock}
                      error={errors.cvv}
                    />
                    
                    <div className="md:col-span-2">
                      <FormInput
                        label="Name on Card"
                        name="nameOnCard"
                        value={paymentInfo.nameOnCard}
                        onChange={handlePaymentChange}
                        required
                        placeholder="John Doe"
                        icon={User}
                        error={errors.nameOnCard}
                      />
                    </div>
                  </div>
                )}

                {/* UPI Details */}
                {paymentInfo.method === 'upi' && (
                  <FormInput
                    label="UPI ID"
                    name="upiId"
                    value={paymentInfo.upiId}
                    onChange={handlePaymentChange}
                    required
                    placeholder="yourname@paytm"
                    icon={Phone}
                    error={errors.upiId}
                  />
                )}

                {/* COD Note */}
                {paymentInfo.method === 'cod' && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm text-yellow-800">
                      Cash on Delivery is available for orders above ₹500. 
                      Please keep exact change ready for the delivery.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Review Order */}
            {currentStep === 3 && (
              <div className="space-y-6">
                {/* Order Items */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Order Review
                  </h2>
                  
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex items-center space-x-4 border-b border-gray-200 pb-4">
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-16 h-20 object-cover rounded-md"
                        />
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{item.name}</h3>
                          <p className="text-sm text-gray-600">
                            {item.fabric} • {item.color} • Qty: {item.quantity}
                          </p>
                          <p className="text-sm font-medium text-maroon-700">
                            ₹{(item.price * item.quantity).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shipping Details */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Shipping Address
                  </h3>
                  <div className="text-sm text-gray-600">
                    <p className="font-medium text-gray-900">{shippingInfo.name}</p>
                    <p>{shippingInfo.address}</p>
                    <p>{shippingInfo.city}, {shippingInfo.state} - {shippingInfo.pincode}</p>
                    <p>{shippingInfo.phone}</p>
                  </div>
                </div>

                {/* Payment Details */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Payment Method
                  </h3>
                  <p className="text-sm text-gray-600 capitalize">
                    {paymentInfo.method === 'card' && 'Credit/Debit Card'}
                    {paymentInfo.method === 'upi' && `UPI (${paymentInfo.upiId})`}
                    {paymentInfo.method === 'cod' && 'Cash on Delivery'}
                  </p>
                </div>

                {errors.submit && (
                  <div className="bg-red-50 border border-red-200 rounded-md p-4">
                    <p className="text-sm text-red-600">{errors.submit}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Order Summary
              </h2>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)
                  </span>
                  <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      `₹${shipping}`
                    )}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">GST (18%)</span>
                  <span className="font-medium">₹{tax.toLocaleString()}</span>
                </div>
                
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span className="text-maroon-700">₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="mt-6 space-y-3">
                {currentStep < 3 ? (
                  <button
                    onClick={handleStepNext}
                    className="w-full bg-maroon-700 hover:bg-maroon-800 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isLoading}
                    className="w-full bg-maroon-700 hover:bg-maroon-800 text-white font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Processing...
                      </div>
                    ) : (
                      'Place Order'
                    )}
                  </button>
                )}
                
                {currentStep > 1 && (
                  <button
                    onClick={handleStepBack}
                    className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold py-3 px-4 rounded-lg transition-colors"
                  >
                    Back
                  </button>
                )}
              </div>

              {/* Security Note */}
              <div className="mt-6 text-center">
                <div className="inline-flex items-center text-sm text-gray-600">
                  <Lock size={16} className="mr-2" />
                  Secure SSL checkout
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
