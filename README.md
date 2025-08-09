# SareeStore - E-Commerce Frontend

A complete, production-ready e-commerce frontend for a Saree Store built with React.js, Tailwind CSS, and modern web technologies.

## Features

### 🛍️ **User Experience**
- **Home Page**: Featured sarees, new arrivals, seasonal banners
- **Product Catalog**: Advanced filtering by fabric, occasion, color, price
- **Product Details**: Detailed views with multiple images, reviews, and care instructions
- **Shopping Cart**: Add/remove items, quantity management, price calculations
- **Secure Checkout**: Multi-step checkout with payment options
- **Order Tracking**: Complete order history and status tracking

### 👑 **Admin Dashboard**
- **Dashboard**: Sales analytics, order statistics, inventory alerts
- **Product Management**: Add, edit, delete products with image management
- **Order Management**: Track orders, update status, generate invoices
- **Stock Management**: Low stock alerts, inventory tracking

### 🎨 **Design & UX**
- **Responsive Design**: Mobile-first approach, works on all devices
- **Traditional Theme**: Maroon, gold, beige, pastel pink color scheme
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Accessibility**: Screen reader friendly, keyboard navigation

### 🔐 **Authentication & Security**
- **Role-based Access**: Admin and User roles with protected routes
- **Secure Authentication**: Token-based authentication system
- **Guest Shopping**: Browse and search without registration

## Technology Stack

- **Frontend**: React.js 18+ with Vite
- **Styling**: Tailwind CSS with custom theme
- **Routing**: React Router DOM v6
- **State Management**: Context API
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Package Manager**: npm

## Quick Start

### Prerequisites
- Node.js 16+ and npm installed
- Modern web browser

### Installation

1. **Clone and navigate to project:**
   ```bash
   git clone <repository-url>
   cd my-saree-store
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Visit `http://localhost:5173`

## Demo Credentials

### User Account
- **Email**: `user@example.com`
- **Password**: `user123`
- **Access**: Shopping, cart, checkout, order history

### Admin Account  
- **Email**: `admin@sareestore.com`
- **Password**: `admin123`
- **Access**: Full admin dashboard, product & order management

## Project Structure

```
src/
├── assets/           # Static assets and images
├── components/       # Reusable UI components
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   ├── FilterSidebar.jsx
│   ├── Modal.jsx
│   └── FormInput.jsx
├── context/          # React Context providers
│   ├── AuthContext.jsx
│   └── CartContext.jsx
├── layouts/          # Layout components
│   ├── UserLayout.jsx
│   └── AdminLayout.jsx
├── pages/            # Page components
│   ├── public/       # Public pages (Home, Products, etc.)
│   ├── auth/         # Authentication pages
│   ├── user/         # User dashboard pages
│   └── admin/        # Admin dashboard pages
├── utils/            # Utility functions and mock data
├── App.jsx           # Main app component
├── main.jsx          # App entry point
└── index.css         # Global styles
```

## Available Scripts

- **`npm run dev`** - Start development server
- **`npm run build`** - Build for production
- **`npm run preview`** - Preview production build
- **`npm run lint`** - Run ESLint

## Key Features Implementation

### 🛒 **Shopping Cart**
- Persistent cart using localStorage
- Real-time quantity updates
- Price calculations with taxes
- Free shipping threshold

### 🎯 **Product Filtering**
- Multi-criteria filtering (fabric, occasion, color, price)
- Search functionality
- Sort options (price, rating, name)
- Real-time results

### 📱 **Responsive Design**
- Mobile-first CSS Grid and Flexbox
- Tailwind CSS responsive utilities
- Touch-friendly interface
- Optimized images

### 🔐 **Authentication**
- JWT-like token simulation
- Role-based route protection
- Persistent login state
- Secure logout

## Customization

### Colors
The app uses a custom Tailwind theme. Modify `tailwind.config.js` to change:
- Primary: Maroon (`maroon-*`)
- Secondary: Gold (`gold-*`)
- Accent: Beige (`beige-*`)
- Highlight: Pastel Pink (`pastel-pink-*`)

### Mock Data
Update `src/utils/mockData.js` to customize:
- Product catalog
- User accounts  
- Order history
- Filter options

## Production Deployment

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting service:
   - Netlify
   - Vercel  
   - AWS S3
   - Firebase Hosting

## Browser Support

- Chrome 80+
- Firefox 74+
- Safari 13+
- Edge 80+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions:
- Create an issue in the repository
- Contact the development team

---

**SareeStore** - Bringing traditional elegance to modern e-commerce! 🛍️✨