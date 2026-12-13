# Scoreline – Sports Discovery Mobile App

## 1. Project Overview

Scoreline is a cross-platform sports discovery mobile application developed using React Native CLI and TypeScript.

The application allows users to discover English Premier League football events, view match information and scores, explore event details, and manage their favourite matches.

This application is developed as an individual academic project for **IN3210 – Mobile Applications Development, Assignment 2**, at the University of Moratuwa.

- **Application:** Scoreline
- **Platform:** Android and iOS
- **Framework:** React Native CLI
- **Language:** TypeScript

## 2. Main Features

### Authentication
- User login using the DummyJSON authentication API.
- Registration screen.
- Secure authentication token storage using React Native Keychain.
- Session restoration when reopening the application.
- Logout functionality.

### Sports Events
- Retrieve English Premier League events using the ESPN API.
- Display match information, teams, team logos, scores and match status.
- View individual event details.
- Display venue information when available.
- Loading, error and retry handling.

### Favourites
- Add matches to favourites.
- Remove matches from favourites.
- View saved matches in the Favourites tab.
- Persist favourite matches across application restarts using AsyncStorage.

### Infinite Scrolling
- Load additional match cards as the user scrolls.
- Display a loading indicator while loading more items.
- Pull-to-refresh functionality.
- Prevent duplicate events.
- Display available events in batches of 10.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React Native CLI | Mobile application development |
| TypeScript | Type-safe development |
| Redux Toolkit | Global state management |
| RTK Query | Sports API integration and data fetching |
| React Navigation | Stack and bottom-tab navigation |
| ESPN Soccer API | Football event information |
| DummyJSON API | User authentication |
| React Native Keychain | Secure token storage |
| AsyncStorage | Favourite data persistence |
| Feather Icons | Application icons |
| Jest | Automated testing |
| React Test Renderer | Test support |

## 4. Assignment-Specific Feature – Infinite Scroll

The assignment-specific twist implemented in Scoreline is Infinite Scroll.

The Home screen initially displays a limited number of events. Additional events are revealed automatically as the user approaches the end of the list.

The implementation includes:

- Initial display of 10 events.
- Loading additional events in batches of 10.
- An `onEndReached` event to detect when the user approaches the end of the list.
- A loading-more indicator.
- Pull-to-refresh to reload the event list.
- Duplicate prevention using event IDs.

**Implementation note:** The ESPN event dataset is fetched through RTK Query, and the Home screen handles incremental display through client-side batching.

## 5. Application Architecture

Scoreline follows a feature-based architecture to organize application functionality.

```text
Scoreline/
│
├── android/
├── ios/
│
├── src/
│   ├── app/
│   │   ├── hooks.ts
│   │   └── store.ts
│   │
│   ├── features/
│   │   ├── auth/
│   │   │   ├── authSlice.ts
│   │   │   ├── LoginScreen.tsx
│   │   │   └── RegisterScreen.tsx
│   │   │
│   │   ├── favourites/
│   │   │   ├── favouritesSlice.ts
│   │   │   └── FavouritesScreen.tsx
│   │   │
│   │   └── sports/
│   │       ├── sportsApi.ts
│   │       ├── HomeScreen.tsx
│   │       ├── EventDetailsScreen.tsx
│   │       └── components/
│   │           └── MatchCard.tsx
│   │
│   └── navigation/
│       └── RootNavigator.tsx
│
├── __mocks__/
│   └── react-native-keychain.ts
│
├── __tests__/
│   └── App.test.tsx
│
├── App.tsx
├── jest.config.js
├── package.json
└── README.md
```

## 6. State Management

Redux Toolkit is used for centralized application state management.

The application uses:

- **Authentication Slice:** Manages authentication state, login and logout.
- **Favourites Slice:** Manages adding and removing favourite matches.
- **RTK Query:** Handles sports event API requests, caching and loading states.

AsyncStorage is used to persist favourites, while React Native Keychain securely stores authentication tokens.

## 7. Navigation

React Navigation is used to provide application navigation.

The application includes:

- Login screen.
- Registration screen.
- Home tab.
- Favourites tab.
- Event Details screen.

A typed stack navigator and bottom-tab navigator are used to organize navigation.

## 8. Installation and Setup

### Prerequisites

- Node.js (version 22.11 or later).
- npm.
- React Native development environment.
- Android Studio and Android SDK for Android development.
- An Android emulator or physical Android device.

### Clone the repository

```bash
git clone https://github.com/SenayaMendis/Scoreline.git
cd Scoreline
```

### Install dependencies

```bash
npm install
```

### Start Metro

```bash
npm start
```

### Run on Android

Open another terminal and execute:

```bash
npm run android
```

Ensure that an Android emulator or connected device is running.

## 9. Testing

Jest is used for automated Redux tests.

Run the test suite:

```bash
npm test -- --runInBand
```

The current automated tests cover:

1. Adding an event to favourites.
2. Removing an event from favourites.
3. Clearing the authentication session on logout.

### Code quality checks

TypeScript:

```bash
npx tsc --noEmit
```

ESLint:

```bash
npm run lint
```

## 10. Screenshots

Application screenshots will be added to the `screenshots/` directory.

| Screen | Screenshot |
|---|---|
| Login | `screenshots/login.png` |
| Home | `screenshots/home.png` |
| Event Details | `screenshots/event-details.png` |
| Favourites | `screenshots/favourites.png` |
| Infinite Scroll | `screenshots/infinite-scroll.png` |

## 11. Key Technical Decisions

1. **React Native CLI:** Selected to develop a cross-platform native mobile application with direct access to Android and iOS native configurations.

2. **Redux Toolkit:** Selected to manage shared application state in a structured and maintainable way.

3. **RTK Query:** Selected to handle API requests, caching and server-state management.

4. **React Native Keychain:** Selected to securely store authentication tokens instead of storing them in ordinary application storage.

5. **AsyncStorage:** Selected to persist favourite matches across application restarts.

6. **Feature-based architecture:** Selected to separate authentication, sports and favourites functionality, improving code organization and maintainability.

7. **Client-side batch loading:** Selected to implement the assignment's infinite scrolling requirement while avoiding duplicate event displays.

## 12. Academic Information

- **Module:** IN3210 – Mobile Applications Development
- **Assignment:** Assignment 2 – Build Your Own Discovery App
- **Project:** Scoreline – Sports Discovery Mobile App
- **Institution:** University of Moratuwa
- **Project Type:** Individual Academic Project

## 13. License

This project is developed for academic purposes.
