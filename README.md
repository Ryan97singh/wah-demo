# WahPragetX - Shopify-Themed React Native App

A modern, Shopify-inspired React Native e-commerce application with a beautiful UI and comprehensive shopping experience.

## 🚀 Features

- **Shopify-Inspired Design**: Modern e-commerce UI with Shopify's signature green color scheme
- **Product Catalog**: Browse products with beautiful cards, ratings, and pricing
- **Category Navigation**: Organized product categories with visual icons
- **Shopping Cart**: Add products to cart with quantity management
- **Responsive Design**: Optimized for both mobile and tablet devices
- **TypeScript Support**: Full TypeScript implementation for better development experience
- **Navigation**: Bottom tab navigation with stack navigation support

## 📱 Screenshots

The app includes:

- **Home Screen**: Featured products, categories, and promotional content
- **Search Screen**: Product search functionality (placeholder)
- **Cart Screen**: Shopping cart management (placeholder)
- **Orders Screen**: Order history and tracking (placeholder)
- **Profile Screen**: User account management (placeholder)

## 🛠 Tech Stack

- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and tools
- **TypeScript**: Type-safe JavaScript
- **React Navigation**: Navigation library
- **Custom Theme System**: Shopify-inspired design system

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd WahPragetX
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Run on your device**
   - **iOS**: `npm run ios`
   - **Android**: `npm run android`
   - **Web**: `npm run web`

## 🏗 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx      # Custom button component
│   └── ProductCard.tsx # Product display card
├── navigation/          # Navigation configuration
│   └── AppNavigator.tsx # Main navigation setup
├── screens/            # App screens
│   └── HomeScreen.tsx  # Main home screen
├── services/           # API and business logic
├── types/              # TypeScript type definitions
│   └── index.ts        # Main type definitions
├── utils/              # Utility functions
│   └── theme.ts        # Design system and theme
└── assets/             # Images and static assets
    └── images/         # Image assets
```

## 🎨 Design System

The app uses a comprehensive design system inspired by Shopify:

### Colors

- **Primary**: Shopify Green (#008060)
- **Secondary**: Shopify Gray (#5C5F62)
- **Accent**: Coral Red (#FF6B6B)
- **Success**: Green (#00C851)
- **Warning**: Yellow (#FFB100)
- **Error**: Red (#FF4444)

### Typography

- **Font Sizes**: 12px to 36px scale
- **Font Weights**: Regular, Medium, Bold
- **Line Heights**: Tight (1.2), Normal (1.5), Relaxed (1.75)

### Spacing

- **Scale**: 4px, 8px, 16px, 24px, 32px, 48px, 64px
- **Border Radius**: 4px, 8px, 12px, 16px, Full

## 🔧 Customization

### Adding New Products

Edit the `mockProducts` array in `src/screens/HomeScreen.tsx`:

```typescript
const newProduct: Product = {
  id: "unique-id",
  title: "Product Name",
  description: "Product description",
  price: 99.99,
  images: ["image-url"],
  variants: [{ id: "1", title: "Default", price: 99.99, available: true }],
  tags: ["tag1", "tag2"],
  category: "Category",
  inStock: true,
  rating: 4.5,
  reviewCount: 100,
};
```

### Modifying the Theme

Edit `src/utils/theme.ts` to customize colors, typography, and spacing.

### Adding New Screens

1. Create a new screen in `src/screens/`
2. Add it to the navigation in `src/navigation/AppNavigator.tsx`

## 📱 Platform Support

- ✅ iOS
- ✅ Android
- ✅ Web (Expo)

## 🚀 Deployment

### Building for Production

1. **Configure app.json** with your app details
2. **Build the app**:

   ```bash
   # For iOS
   expo build:ios

   # For Android
   expo build:android
   ```

### Publishing to App Stores

1. **iOS App Store**:

   - Use Expo Application Services (EAS)
   - Configure certificates and provisioning profiles

2. **Google Play Store**:
   - Generate signed APK/AAB
   - Upload to Google Play Console

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Check the Expo documentation
- Review React Native documentation

## 🔮 Future Enhancements

- [ ] Product detail screen
- [ ] Shopping cart functionality
- [ ] User authentication
- [ ] Payment integration
- [ ] Order management
- [ ] Push notifications
- [ ] Offline support
- [ ] Analytics integration
- [ ] Multi-language support
- [ ] Dark mode theme

---

Built with ❤️ using React Native and Expo
