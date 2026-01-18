# SendSprint Task

A React Native transaction history application built with Expo and Expo Router, demonstrating modern React Native best practices with clean architecture, TypeScript, and component-based design.

## 🚀 Features

- **Transaction History Display** - View all transactions with detailed information
- **Real-time Data Fetching** - API integration with fallback to mock data
- **Loading & Error States** - Proper UI feedback for all states
- **Modern Architecture** - Clean separation of concerns with hooks, services, and utilities
- **TypeScript Support** - Full type safety throughout the application
- **Responsive Design** - Optimized for mobile devices

## 📱 Screens

### Transaction History
- Displays list of transactions with recipient, type, amount, and date
- Color-coded status indicators (Completed: Green, Pending: Orange, Failed: Red)
- Pull-to-refresh functionality
- Loading and error state handling

## 🏗️ Project Structure

```
SendSprintTask/
├── app/
│   ├── _layout.tsx                    # Root layout with navigation
│   └── (transaction-history)/
│       └── index.tsx                  # Transaction history screen
├── components/
│   ├── TransactionItem.tsx             # Reusable transaction list item
│   ├── LoadingState.tsx               # Loading indicator component
│   └── ErrorState.tsx                # Error display component
├── hooks/
│   └── useTransactions.ts             # Custom hook for transaction logic
├── services/
│   └── apiService.ts                 # API service layer
├── utils/
│   └── transactionHelpers.ts          # Utility functions
└── README.md
```

## 🛠️ Tech Stack

- **React Native** - Mobile app framework
- **Expo** - Development platform and tooling
- **Expo Router** - File-based routing
- **TypeScript** - Type safety
- **React Hooks** - State management
- **React Native Reanimated** - Animations

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Expo CLI** (`npm install -g @expo/cli`)
- **Xcode** (for iOS development - macOS only)
- **Android Studio** (for Android development)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd SendSprintTask
```

### 2. Install Dependencies

```bash
# Using npm
npm install

# Or using yarn
yarn install
```

### 3. Start the Development Server

```bash
# Start the Expo development server
npm start

# Or using yarn
yarn start
```

### 4. Run on Device/Simulator

After starting the development server, you can run the app on:

#### iOS (macOS only)
```bash
# Run on iOS Simulator
npm run ios

# Or using yarn
yarn ios
```

#### Android
```bash
# Run on Android Emulator/Device
npm run android

# Or using yarn
yarn android
```

#### Web
```bash
# Run in web browser
npm run web

# Or using yarn
yarn web
```

##  Development Commands

```bash
# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on Web
npm run web

# Install iOS dependencies (if needed)
cd ios && pod install && cd ..
```

## 🌐 API Integration

The app is configured to fetch data from:
```
GET: https://api.sendsprint.com/transactions/user/12345
```

**Mock Data Fallback**: If the API is unavailable, the app automatically falls back to mock data for development.

### API Response Format
```typescript
{
  "transactions": [
    {
      "id": "T001",
      "type": "DEPOSIT",
      "status": "COMPLETED",
      "amount": 500.00,
      "currency": "USD",
      "date": "2026-01-10T10:00:00Z",
      "recipient_name": "Self"
    },
    {
      "id": "T002",
      "type": "TRANSFER",
      "status": "PENDING",
      "amount": 150.50,
      "currency": "EUR",
      "date": "2026-01-13T15:30:00Z",
      "recipient_name": "Akinola Adekunle"
    },
    {
      "id": "T003",
      "type": "TRANSFER",
      "status": "FAILED",
      "amount": 75.00,
      "currency": "NGN",
      "date": "2026-01-14T09:45:00Z",
      "recipient_name": "Nkechi Okoro"
    }
  ]
}
```

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run tests in watch mode (when implemented)
npm run test:watch
```

## 📝 Code Quality

This project follows modern React Native best practices:

- **Component Composition** - Reusable, focused components
- **Custom Hooks** - Logic extraction and reusability
- **TypeScript** - Full type safety
- **Clean Architecture** - Separation of concerns
- **Error Handling** - Comprehensive error management
- **Loading States** - Proper UX feedback

## 🔍 Key Files

- `app/(transaction-history)/index.tsx` - Main transaction history screen
- `hooks/useTransactions.ts` - Transaction data management hook
- `services/apiService.ts` - API service layer
- `components/TransactionItem.tsx` - Transaction list item component
- `utils/transactionHelpers.ts` - Utility functions for formatting

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npx expo start --clear
   ```

2. **Node modules issues**
   ```bash
   rm -rf node_modules
   npm install
   ```

3. **iOS build issues**
   ```bash
   cd ios && pod install && cd ..
   npx expo run:ios --clear
   ```

4. **Android build issues**
   ```bash
   npx expo run:android --clear
   ```

4. **Connection issues**
   - Ensure your device and computer are on the same WiFi network
   - Try using tunnel mode: `npx expo start --tunnel`
