import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import ProductCard from '../../components/ProductCard';
import { sarees, banners } from '../../utils/mockData';

const Home = () => {
  const featuredSarees = sarees.filter(saree => saree.featured).slice(0, 4);
  const trendingSarees = sarees.filter(saree => saree.trending).slice(0, 4);
  const newArrivals = sarees.slice(0, 4);

  const categoryImage = "/download.jpeg";
  
  const categories = [
    {
      name: 'Wedding Collection',
      image: categoryImage,
      link: '/products?occasion=Wedding',
      description: 'Exquisite bridal sarees'
    },
    {
      name: 'Silk Sarees',
      image: categoryImage,
      link: '/products?fabric=Silk',
      description: 'Premium silk collection'
    },
    {
      name: 'Cotton Sarees',
      image: categoryImage,
      link: '/products?fabric=Cotton',
      description: 'Comfortable daily wear'
    },
    {
      name: 'Party Wear',
      image: categoryImage,
      link: '/products?occasion=Party',
      description: 'Glamorous party sarees'
    }
  ];

  const testimonialImage = "/download.jpeg";
  
  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      rating: 5,
      comment: 'Beautiful collection and excellent quality. The Banarasi saree I bought was exactly as shown in the pictures.',
      image: testimonialImage
    },
    {
      name: 'Anita Reddy',
      location: 'Hyderabad',
      rating: 5,
      comment: 'Fast delivery and authentic products. Very happy with my purchase. Will definitely buy again.',
      image: testimonialImage
    },
    {
      name: 'Meera Patel',
      location: 'Ahmedabad',
      rating: 5,
      comment: 'Great customer service and beautiful sarees. The cotton sarees are very comfortable.',
      image: testimonialImage
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative gradient-bg">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
                Elegant Sarees for Every 
                <span className="block gradient-text text-white">Occasion</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-maroon-100">
                Discover our curated collection of authentic Indian sarees, from traditional Banarasi silk to contemporary designs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/products" 
                  className="inline-flex items-center justify-center px-8 py-4 btn-secondary font-semibold rounded-lg"
                >
                  Shop Now
                  <ArrowRight className="ml-2" size={20} />
                </Link>
                <Link 
                  to="/products?occasion=Wedding" 
                  className="inline-flex items-center justify-center px-8 py-4 btn-outline font-semibold rounded-lg border-2 border-white text-white hover:bg-white hover:text-maroon-700"
                >
                  Wedding Collection
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <img 
                src="/download.jpeg" 
                alt="Beautiful saree" 
                className="rounded-lg shadow-2xl gradient-shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="gradient-bg-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-maroon-700" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2 gradient-text">Free Shipping</h3>
              <p className="text-gray-600">Free shipping on orders above ₹2,999 across India</p>
            </div>
            <div className="text-center">
              <div className="gradient-bg-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-maroon-700" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2 gradient-text">Authentic Products</h3>
              <p className="text-gray-600">100% authentic sarees directly from weavers</p>
            </div>
            <div className="text-center">
              <div className="gradient-bg-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <RotateCcw className="text-maroon-700" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2 gradient-text">Easy Returns</h3>
              <p className="text-gray-600">15-day hassle-free return policy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text mb-4">
              Shop by Category
            </h2>
            <p className="text-xl text-gray-600">
              Find the perfect saree for every occasion
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link 
                key={index}
                to={category.link}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 gradient-shadow"
              >
                <div className="aspect-square">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/50 transition-all duration-300"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <h3 className="text-xl font-semibold mb-2 transform group-hover:translate-y-[-4px] transition-transform duration-300">{category.name}</h3>
                  <p className="text-sm opacity-90 transform group-hover:translate-y-[-2px] transition-transform duration-300">{category.description}</p>
                  <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="inline-flex items-center text-sm font-medium gradient-text bg-white px-3 py-1 rounded-full">
                      Explore Collection
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text mb-4">
                Featured Sarees
              </h2>
              <p className="text-xl text-gray-600">
                Handpicked collection of our best sellers
              </p>
            </div>
            <Link 
              to="/products?featured=true" 
              className="hidden md:inline-flex items-center text-maroon-700 hover:text-maroon-800 font-semibold"
            >
              View All
              <ArrowRight className="ml-1" size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredSarees.map((saree) => (
              <ProductCard key={saree.id} product={saree} showQuickView={true} />
            ))}
          </div>
          
          <div className="text-center mt-8 md:hidden">
            <Link 
              to="/products?featured=true"
              className="inline-flex items-center text-maroon-700 hover:text-maroon-800 font-semibold"
            >
              View All Featured
              <ArrowRight className="ml-1" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text mb-4">
                Trending Now
              </h2>
              <p className="text-xl text-gray-600">
                What's popular among our customers
              </p>
            </div>
            <Link 
              to="/products?trending=true" 
              className="hidden md:inline-flex items-center text-maroon-700 hover:text-maroon-800 font-semibold"
            >
              View All
              <ArrowRight className="ml-1" size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingSarees.map((saree) => (
              <ProductCard key={saree.id} product={saree} showQuickView={true} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-maroon-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Don't just take our word for it
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-maroon-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-maroon-100 mb-8">
            Get the latest updates on new arrivals and exclusive offers
          </p>
          
          <div className="max-w-md mx-auto">
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-l-lg border-0 focus:ring-2 focus:ring-gold-500"
              />
              <button className="px-6 py-3 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-r-lg transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
