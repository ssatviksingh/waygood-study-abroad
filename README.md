# 🎓 WayGood Study Abroad

A professional React Native mobile app for exploring study abroad universities and programs worldwide. Built as a technical assignment for the WayGood React Native Internship.

---

## 📱 Screenshots

<p float="left">
  <img src="assets/screenshots/splash-screen.png" width="200" />
  <img src="assets/screenshots/home-screen.png" width="200" />
  <img src="assets/screenshots/on-search.png" width="200" />
  <img src="assets/screenshots/detail-screen.png" width="200" />
</p>

---

## ✨ Features

- 🔍 Live search filtering by university name and country
- 🏫 Browse 8 international universities across 8 countries
- 📋 Detailed university profiles with full descriptions
- 🎓 Programs offered, QS rankings, and tuition information
- 🌍 Country flags and badges for visual identification
- ↩️ Smooth navigation between Home and Detail screens
- 💫 Branded splash screen on app launch
- 📱 Fully responsive layout across all screen sizes
- 🎨 Professional corporate UI with deep navy color scheme

---

## 🛠 Tech Stack

| Technology              | Purpose              |
| ----------------------- | -------------------- |
| React Native            | Mobile app framework |
| Expo (Managed Workflow) | Development platform |
| TypeScript              | Type safety          |
| React Navigation v6     | Screen navigation    |
| React Hooks             | State management     |
| StyleSheet API          | Responsive styling   |

---

## 📁 Project Structure

src/
├── components/ # Reusable UI components
│ ├── ProgramCard.tsx
│ ├── SearchBar.tsx
│ └── CountryBadge.tsx
├── screens/ # App screens
│ ├── HomeScreen.tsx
│ └── DetailScreen.tsx
├── navigation/ # Navigation setup
│ ├── RootNavigator.tsx
│ └── types.ts
├── data/ # Static data
│ └── programs.ts
├── hooks/ # Custom hooks
│ └── usePrograms.ts
└── constants/ # Design tokens
├── colors.ts
└── spacing.ts

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Expo Go app installed on your phone ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779))
- Phone and computer on the same WiFi network

### Installation

1. Clone the repository

   ```bash
   git clone https://github.com/YOURUSERNAME/waygood-study-abroad.git
   ```

2. Navigate into the project

   ```bash
   cd waygood-study-abroad
   ```

3. Install dependencies

   ```bash
   npm install
   ```

4. Start the development server

   ```bash
   npx expo start
   ```

5. Scan the QR code with Expo Go (Android) or Camera app (iOS)

---

## 🏗 Design Decisions

**Expo Managed Workflow** was chosen for rapid development and easy testing via Expo Go — reviewers can run the app instantly by scanning a QR code without needing Xcode or Android Studio.

**TypeScript** is used throughout for type safety, better IDE support, and to demonstrate production-level coding practices with typed navigation params and component props.

**Component Architecture** follows separation of concerns — reusable components (`ProgramCard`, `SearchBar`, `CountryBadge`) are isolated from screen logic, making the codebase scalable and easy to maintain.

**Responsive Layout** uses `Dimensions.get('window')` and flex-based layouts instead of fixed pixel values, ensuring the UI adapts correctly across different Android and iOS screen sizes.

---

## 👨‍💻 Author

Built with ❤️ as a technical assignment for the **WayGood React Native Internship**.

---

## 📄 License

This project is for evaluation purposes only.
