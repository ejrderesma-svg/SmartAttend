import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import AttendanceScreen from './src/screens/AttendanceScreen';
import AttendanceActionScreen from './src/screens/AttendanceActionScreen';
import AttendanceRecordsScreen from './src/screens/AttendanceRecordsScreen';
import ScannerScreen from './src/screens/ScannerScreen';
import StudentQRScreen from './src/screens/StudentQRScreen';
import FeesScreen from './src/screens/FeesScreen';
import PaymentsScreen from './src/screens/PaymentsScreen';
import PaymentRecordsScreen from './src/screens/PaymentRecordsScreen';
import RecordsScreen from './src/screens/RecordsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#243B67' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: '#F4F6FB' },
        }}
      >
        {!user ? (
          <Stack.Screen name="Login" options={{ headerShown: false }}>
            {(props) => <LoginScreen {...props} onLogin={setUser} />}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="Dashboard" options={{ title: 'SmartAttend' }}>
              {(props) => <DashboardScreen {...props} user={user} onLogout={() => setUser(null)} />}
            </Stack.Screen>
            <Stack.Screen name="Attendance" component={AttendanceScreen} />
            <Stack.Screen name="Attendance Action" component={AttendanceActionScreen} />
            <Stack.Screen name="Attendance Records" component={AttendanceRecordsScreen} />
            <Stack.Screen name="QR Scanner" component={ScannerScreen} />
            <Stack.Screen name="Student QR" component={StudentQRScreen} />
            <Stack.Screen name="Fees" component={FeesScreen} />
            <Stack.Screen name="Payments" component={PaymentsScreen} />
            <Stack.Screen name="Payment Records" component={PaymentRecordsScreen} />
            <Stack.Screen name="Records" component={RecordsScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
