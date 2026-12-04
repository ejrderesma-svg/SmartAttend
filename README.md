# SmartAttend — separate-file React Native project

## Run it
1. Install Node.js LTS and VS Code.
2. Extract this folder and open it in VS Code.
3. Open Terminal → New Terminal.
4. Run `npm install`
5. Run `npx expo start --web` for browser or `npx expo start` for Expo Go.

## Folder layout
- `App.js`: app shell, tabs, shared state
- `src/data/mockData.js`: sample fees and attendance records
- `src/screens/DashboardScreen.js`: dashboard
- `src/screens/AttendanceScreen.js`: manual check-in and QR camera
- `src/screens/PaymentsScreen.js`: fee list and demo pay action
- `src/screens/RecordsScreen.js`: attendance history
- `src/styles.js`: shared styles

## Safety
The payment action is a demo and does not charge money. Data is temporary sample data. Before real use, add secure backend authentication, HTTPS, persistent database, QR token validation, and server-verified payment processing. Never put secret payment API keys in this app.
