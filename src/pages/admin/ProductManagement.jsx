import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye, 
  Package,
  Star,
  MoreVertical,
  ChevronDown
} from 'lucide-react';
import { sarees } from '../../utils/mockData';
import Modal, { ConfirmationModal } from '../../components/Modal';
import FormInput, { FormSelect, FormTextarea } from '../../components/FormInput';

const ProductManagement = () => {
  const [products, setProducts] = useState(sarees);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    fabric: '',
    occasion: '',
    color: '',
    category: '',
    stock: '',
    images: [''],
    blouseIncluded: false,
    trending: false,
    featured: false,
    careInstructions: ''
  });

  const [errors, setErrors] = useState({});

  // Filter and sort products
  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.fabric.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.occasion.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (filterStatus === 'all') return matchesSearch;
      if (filterStatus === 'low-stock') return matchesSearch && product.stock <= 5;
      if (filterStatus === 'out-of-stock') return matchesSearch && product.stock === 0;
      if (filterStatus === 'featured') return matchesSearch && product.featured;
      if (filterStatus === 'trending') return matchesSearch && product.trending;
      
      return matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'stock':
          return a.stock - b.stock;
        case 'rating':
          return b.ratings - a.ratings;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProductForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!productForm.name.trim()) newErrors.name = 'Product name is required';
    if (!productForm.description.trim()) newErrors.description = 'Description is required';
    if (!productForm.price || productForm.price <= 0) newErrors.price = 'Valid price is required';
    if (!productForm.fabric) newErrors.fabric = 'Fabric is required';
    if (!productForm.occasion) newErrors.occasion = 'Occasion is required';
    if (!productForm.color) newErrors.color = 'Color is required';
    if (!productForm.category) newErrors.category = 'Category is required';
    if (!productForm.stock || productForm.stock < 0) newErrors.stock = 'Valid stock quantity is required';
    if (!productForm.images[0]) newErrors.images = 'At least one image URL is required';
    if (!productForm.careInstructions.trim()) newErrors.careInstructions = 'Care instructions are required';
    
    return newErrors;
  };

  const handleAddProduct = () => {
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    const newProduct = {
      id: Math.max(...products.map(p => p.id)) + 1,
      ...productForm,
      price: parseFloat(productForm.price),
      originalPrice: productForm.originalPrice ? parseFloat(productForm.originalPrice) : null,
      stock: parseInt(productForm.stock),
      ratings: 0,
      reviews: 0,
      images: productForm.images.filter(img => img.trim())
    };

    setProducts(prev => [...prev, newProduct]);
    setIsAddModalOpen(false);
    resetForm();
  };

  const handleEditProduct = () => {
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    const updatedProduct = {
      ...selectedProduct,
      ...productForm,
      price: parseFloat(productForm.price),
      originalPrice: productForm.originalPrice ? parseFloat(productForm.originalPrice) : null,
      stock: parseInt(productForm.stock),
      images: productForm.images.filter(img => img.trim())
    };

    setProducts(prev => prev.map(p => p.id === selectedProduct.id ? updatedProduct : p));
    setIsEditModalOpen(false);
    resetForm();
  };

  const handleDeleteProduct = () => {
    setProducts(prev => prev.filter(p => p.id !== selectedProduct.id));
    setIsDeleteModalOpen(false);
    setSelectedProduct(null);
  };

  const resetForm = () => {
    setProductForm({
      name: '',
      description: '',
      price: '',
      originalPrice: '',
      fabric: '',
      occasion: '',
      color: '',
      category: '',
      stock: '',
      images: [''],
      blouseIncluded: false,
      trending: false,
      featured: false,
      careInstructions: ''
    });
    setErrors({});
    setSelectedProduct(null);
  };

  const openEditModal = (product) => {
    setSelectedProduct(product);
    setProductForm({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      originalPrice: product.originalPrice?.toString() || '',
      fabric: product.fabric,
      occasion: product.occasion,
      color: product.color,
      category: product.category,
      stock: product.stock.toString(),
      images: product.images.length > 0 ? product.images : [''],
      blouseIncluded: product.blouseIncluded,
      trending: product.trending,
      featured: product.featured,
      careInstructions: product.careInstructions
    });
    setIsEditModalOpen(true);
  };

  const addImageField = () => {
    setProductForm(prev => ({
      ...prev,
      images: [...prev.images, '']
    }));
  };

  const updateImageField = (index, value) => {
    setProductForm(prev => ({
      ...prev,
      images: prev.images.map((img, i) => i === index ? value : img)
    }));
  };

  const removeImageField = (index) => {
    if (productForm.images.length > 1) {
      setProductForm(prev => ({
        ...prev,
        images: prev.images.filter((_, i) => i !== index)
      }));
    }
  };

  // Product Form Component
  const ProductForm = ({ isEdit = false }) => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormInput
          label="Product Name"
          name="name"
          value={productForm.name}
          onChange={handleFormChange}
          required
          error={errors.name}
        />
        
        <FormSelect
          label="Category"
          name="category"
          value={productForm.category}
          onChange={handleFormChange}
          required
          options={['Traditional', 'Modern', 'Designer', 'Bridal', 'Handloom', 'Party Wear', 'Casual']}
          error={errors.category}
        />
        
        <FormSelect
          label="Fabric"
          name="fabric"
          value={productForm.fabric}
          onChange={handleFormChange}
          required
          options={['Silk', 'Cotton', 'Georgette', 'Chiffon']}
          error={errors.fabric}
        />
        
        <FormSelect
          label="Occasion"
          name="occasion"
          value={productForm.occasion}
          onChange={handleFormChange}
          required
          options={['Wedding', 'Party', 'Casual', 'Festival']}
          error={errors.occasion}
        />
        
        <FormSelect
          label="Color"
          name="color"
          value={productForm.color}
          onChange={handleFormChange}
          required
          options={['Maroon', 'Gold', 'Beige', 'Pink', 'Red', 'Blue', 'Green', 'Purple', 'Orange', 'Black', 'White']}
          error={errors.color}
        />
        
        <FormInput
          label="Stock Quantity"
          type="number"
          name="stock"
          value={productForm.stock}
          onChange={handleFormChange}
          required
          min="0"
          error={errors.stock}
        />
        
        <FormInput
          label="Price (₹)"
          type="number"
          name="price"
          value={productForm.price}
          onChange={handleFormChange}
          required
          min="0"
          step="0.01"
          error={errors.price}
        />
        
        <FormInput
          label="Original Price (₹)"
          type="number"
          name="originalPrice"
          value={productForm.originalPrice}
          onChange={handleFormChange}
          min="0"
          step="0.01"
          helper="Leave empty if no discount"
        />
      </div>
      
      <FormTextarea
        label="Description"
        name="description"
        value={productForm.description}
        onChange={handleFormChange}
        required
        rows={4}
        error={errors.description}
      />
      
      <FormTextarea
        label="Care Instructions"
        name="careInstructions"
        value={productForm.careInstructions}
        onChange={handleFormChange}
        required
        rows={3}
        error={errors.careInstructions}
      />
      
      {/* Images */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Product Images *
        </label>
        {productForm.images.map((image, index) => (
          <div key={index} className="flex items-center space-x-2 mb-2">
            <input
              type="url"
              value={image}
              onChange={(e) => updateImageField(index, e.target.value)}
              placeholder="Enter image URL"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500"
            />
            {productForm.images.length > 1 && (
              <button
                type="button"
                onClick={() => removeImageField(index)}
                className="p-2 text-red-600 hover:text-red-800"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={addImageField}
          className="text-sm text-maroon-700 hover:text-maroon-800 font-medium"
        >
          + Add another image
        </button>
        {errors.images && (
          <p className="text-sm text-red-600 mt-1">{errors.images}</p>
        )}
      </div>
      
      {/* Checkboxes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <label className="flex items-center">
          <input
            type="checkbox"
            name="blouseIncluded"
            checked={productForm.blouseIncluded}
            onChange={handleFormChange}
            className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
          />
          <span className="ml-2 text-sm text-gray-700">Blouse Included</span>
        </label>
        
        <label className="flex items-center">
          <input
            type="checkbox"
            name="featured"
            checked={productForm.featured}
            onChange={handleFormChange}
            className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
          />
          <span className="ml-2 text-sm text-gray-700">Featured Product</span>
        </label>
        
        <label className="flex items-center">
          <input
            type="checkbox"
            name="trending"
            checked={productForm.trending}
            onChange={handleFormChange}
            className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
          />
          <span className="ml-2 text-sm text-gray-700">Trending Product</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold gradient-text">
            Product Management
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your saree inventory and product details
          </p>
        </div>
        
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="btn-primary mt-4 md:mt-0 inline-flex items-center px-4 py-2 rounded-lg"
        >
          <Plus size={16} className="mr-2" />
          Add Product
        </button>
      </div>

      {/* Filters and Search */}
      <div className="card-gradient shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500"
            />
          </div>

          {/* Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500"
          >
            <option value="all">All Products</option>
            <option value="featured">Featured</option>
            <option value="trending">Trending</option>
            <option value="low-stock">Low Stock</option>
            <option value="out-of-stock">Out of Stock</option>
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500"
          >
            <option value="name">Sort by Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="stock">Stock Quantity</option>
            <option value="rating">Rating</option>
          </select>

          {/* Results count */}
          <div className="flex items-center text-sm text-gray-600">
            Showing {filteredProducts.length} of {products.length} products
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="card-gradient shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rating
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-12 h-12 rounded-md object-cover"
                      />
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900 line-clamp-1">
                          {product.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {product.fabric} • {product.color}
                        </div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {product.category}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>
                      <span className="font-medium">₹{product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <div className="text-xs text-gray-500 line-through">
                          ₹{product.originalPrice.toLocaleString()}
                        </div>
                      )}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      product.stock === 0 ? 'bg-red-100 text-red-800' :
                      product.stock <= 5 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {product.stock} units
                    </span>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center">
                      <Star size={14} className="text-yellow-400 fill-current mr-1" />
                      <span>{product.ratings}</span>
                      <span className="text-gray-500 ml-1">({product.reviews})</span>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-1">
                      {product.featured && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-maroon-100 text-maroon-800">
                          Featured
                        </span>
                      )}
                      {product.trending && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gold-100 text-gold-800">
                          Trending
                        </span>
                      )}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => {
                          setSelectedProduct(product);
                          setIsViewModalOpen(true);
                        }}
                        className="text-gray-400 hover:text-gray-600"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      
                      <button
                        onClick={() => openEditModal(product)}
                        className="text-blue-400 hover:text-blue-600"
                        title="Edit Product"
                      >
                        <Edit size={16} />
                      </button>
                      
                      <button
                        onClick={() => {
                          setSelectedProduct(product);
                          setIsDeleteModalOpen(true);
                        }}
                        className="text-red-400 hover:text-red-600"
                        title="Delete Product"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Package size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600">
              {searchTerm || filterStatus !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'Get started by adding your first product'
              }
            </p>
          </div>
        )}
      </div>

      {/* Add Product Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          resetForm();
        }}
        title="Add New Product"
        size="xl"
      >
        <div className="p-6">
          <ProductForm />
          
          <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
            <button
              onClick={() => {
                setIsAddModalOpen(false);
                resetForm();
              }}
              className="btn-outline px-4 py-2 text-gray-700 rounded-md"
            >
              Cancel
            </button>
            <button
              onClick={handleAddProduct}
              className="btn-primary px-4 py-2 rounded-md"
            >
              Add Product
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit Product Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          resetForm();
        }}
        title="Edit Product"
        size="xl"
      >
        <div className="p-6">
          <ProductForm isEdit={true} />
          
          <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
            <button
              onClick={() => {
                setIsEditModalOpen(false);
                resetForm();
              }}
              className="btn-outline px-4 py-2 text-gray-700 rounded-md"
            >
              Cancel
            </button>
            <button
              onClick={handleEditProduct}
              className="btn-primary px-4 py-2 rounded-md"
            >
              Update Product
            </button>
          </div>
        </div>
      </Modal>

      {/* View Product Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedProduct(null);
        }}
        title="Product Details"
        size="lg"
      >
        {selectedProduct && (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <img
                  src={selectedProduct.images[0]}
                  alt={selectedProduct.name}
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{selectedProduct.name}</h3>
                  <p className="text-gray-600 mt-2">{selectedProduct.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-900">Price:</span>
                    <p>₹{selectedProduct.price.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Stock:</span>
                    <p>{selectedProduct.stock} units</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Fabric:</span>
                    <p>{selectedProduct.fabric}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Occasion:</span>
                    <p>{selectedProduct.occasion}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Color:</span>
                    <p>{selectedProduct.color}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Category:</span>
                    <p>{selectedProduct.category}</p>
                  </div>
                </div>
                
                <div>
                  <span className="font-medium text-gray-900">Care Instructions:</span>
                  <p className="text-sm text-gray-600 mt-1">{selectedProduct.careInstructions}</p>
                </div>
                
                <div className="flex space-x-2">
                  {selectedProduct.blouseIncluded && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Blouse Included
                    </span>
                  )}
                  {selectedProduct.featured && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-maroon-100 text-maroon-800">
                      Featured
                    </span>
                  )}
                  {selectedProduct.trending && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gold-100 text-gold-800">
                      Trending
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedProduct(null);
        }}
        onConfirm={handleDeleteProduct}
        title="Delete Product"
        message={`Are you sure you want to delete "${selectedProduct?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

export default ProductManagement;
