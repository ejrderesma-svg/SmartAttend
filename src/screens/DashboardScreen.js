import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import styles from '../appStyles';
import { students, fees, initialAttendance, initialPayments } from '../data/mockData';

const menu = [
  ['Attendance', 'Record student attendance'],
  ['QR Scanner', 'Scan a student QR code'],
  ['Student QR', 'Show a sample student QR'],
  ['Attendance Records', 'View attendance history'],
  ['Fees', 'View activity and event fees'],
  ['Payments', 'Record a fee payment'],
  ['Payment Records', 'View payment history'],
  ['Records', 'View student records'],
];

export default function DashboardScreen({ navigation, user, onLogout }) {
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.heading}>Welcome, {user.username}!</Text>
      <Text style={styles.subtitle}>Here is your school system overview.</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        {[
          ['Students', students.length],
          ['Today Attendance', initialAttendance.length],
          ['Fees', fees.length],
          ['Payments', initialPayments.length],
        ].map(([label, value]) => (
          <View key={label} style={[styles.card, { width: '48%' }]}>
            <Text style={{ color: '#64748B' }}>{label}</Text>
            <Text style={{ color: '#243B67', fontSize: 27, fontWeight: 'bold', marginTop: 5 }}>{value}</Text>
          </View>
        ))}
      </View>
      <Text style={[styles.heading, { fontSize: 19, marginTop: 8 }]}>System Menu</Text>
      {menu.map(([name, description]) => (
        <TouchableOpacity key={name} style={styles.card} onPress={() => navigation.navigate(name)}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{name}</Text>
              <Text style={styles.text}>{description}</Text>
            </View>
            <Text style={{ color: '#315A9B', fontSize: 22 }}>›</Text>
          </View>
        </TouchableOpacity>
      ))}
      <TouchableOpacity style={[styles.button, { backgroundColor: '#B42318', marginTop: 10 }]} onPress={() => Alert.alert('Log out', 'Are you sure you want to log out?', [{ text: 'Cancel' }, { text: 'Log out', onPress: onLogout }])}>
        <Text style={styles.buttonText}>LOG OUT</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
