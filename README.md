# Upcycled Streetwear E-Commerce Dashboard

A modern, responsive web-based e-commerce management system designed specifically for Upcycled Streetwear. This application streamlines business operations with a focus on the unique "mine," "grab," and "steal" selling style.

## 🎯 Mission

Our mission is to build a simple and efficient web-based platform that makes managing the Upcycled Streetwear business easier by:

- Automating the tracking of "mine," "grab," and "steal" claims
- Providing real-time inventory management
- Offering comprehensive sales analytics
- Maintaining a customer database with preferences
- Auto-deleting sold items after 24 hours

## ✨ Features

### 🏠 Dashboard
- Overview of total and monthly sales
- Product statistics and inventory status
- Recent orders with status tracking
- Quick action buttons for common tasks

### 📦 Product Management
- Add, edit, and delete products with ease
- Image upload and product categorization
- Status tracking (available, sold, reserved)
- Search and filter functionality
- Auto-cleanup for sold items

### 📊 Sales Analytics
- Detailed sales performance metrics
- Sales breakdown by status (mine/grab/steal)
- Category-wise sales analysis
- Customer conversion tracking
- Export capabilities

### 👥 Customer Management
- Complete customer profiles
- Order history and preferences
- Customer segmentation (VIP, Regular, Casual, New)
- Contact information management
- Activity tracking

## 🎨 Design System

### Color Palette
- **Primary Green**: `#135918` - Main brand color
- **Light Green**: `#a8c3a0` - Secondary elements
- **Dark Gray**: `#333333` - Text and headings
- **Cream**: `#fffcf0` - Background color

### Technology Stack
- **Frontend**: React JS (JSX)
- **Styling**: Tailwind CSS
- **Database**: Firebase (Firestore)
- **Authentication**: Firebase Auth
- **Icons**: Lucide React
- **Routing**: React Router DOM

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Firebase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd upcycled-streetwear
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Firebase Setup**
   - Create a new Firebase project
   - Enable Firestore Database
   - Enable Authentication
   - Get your Firebase configuration

4. **Configure Firebase**
   - Open `src/firebase/config.js`
   - Replace the placeholder config with your actual Firebase configuration:
   ```javascript
   const firebaseConfig = {
     apiKey: "your-api-key",
     authDomain: "your-auth-domain",
     projectId: "your-project-id",
     storageBucket: "your-storage-bucket",
     messagingSenderId: "your-messaging-sender-id",
     appId: "your-app-id"
   };
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔐 Authentication

The application includes a secure login system. For demo purposes, you can use:
- **Email**: admin@upcycled.com
- **Password**: admin123

**Note**: In production, set up proper Firebase Authentication with real admin credentials.

## 📱 Features Overview

### Dashboard
- Real-time sales statistics
- Recent order tracking
- System status monitoring
- Quick access to main functions

### Product Management
- **Add Products**: Complete product information with images
- **Edit Products**: Update details, prices, and status
- **Delete Products**: Remove items from inventory
- **Search & Filter**: Find products by name, category, or status
- **Status Tracking**: Monitor available, sold, and reserved items

### Sales Analytics
- **Performance Metrics**: Total sales, orders, average order value
- **Status Analysis**: Breakdown by mine/grab/steal categories
- **Category Insights**: Best-performing product categories
- **Trend Analysis**: Period-over-period comparisons
- **Export Functionality**: Download sales reports

### Customer Management
- **Customer Profiles**: Complete contact and order information
- **Order History**: Track all customer purchases
- **Preferences**: Monitor customer product preferences
- **Segmentation**: VIP, Regular, Casual, and New customer levels
- **Activity Tracking**: Monitor customer engagement

## 🛠️ Customization

### Adding New Features
1. Create new components in `src/components/`
2. Add routes in `src/App.jsx`
3. Update the sidebar navigation in `src/components/Sidebar.jsx`

### Styling
- Modify `src/index.css` for global styles
- Update `tailwind.config.js` for theme customization
- Use the predefined color classes for consistency

### Database Structure
The application uses the following Firestore collections:
- `products` - Product information and inventory
- `customers` - Customer profiles and preferences
- `orders` - Sales transactions and status

## 📦 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Firebase Hosting
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize: `firebase init`
4. Deploy: `firebase deploy`

## 🤝 Contributing

This project was developed by third-year IT students from Southwestern University-PHINMA. For contributions:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is developed for educational purposes and Upcycled Streetwear business operations.

## 🆘 Support

For technical support or questions about the application, please contact the development team.

---

**Developed with ❤️ by Southwestern University-PHINMA IT Students**
