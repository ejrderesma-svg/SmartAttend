import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../appStyles';

export default function AttendanceScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Attendance</Text>
      <Text style={styles.subtitle}>Choose how to record student attendance.</Text>
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Attendance Action')}>
        <Text style={styles.cardTitle}>Manual Attendance</Text>
        <Text style={styles.text}>Mark a student as present or late.</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('QR Scanner')}>
        <Text style={styles.cardTitle}>Scan QR Code</Text>
        <Text style={styles.text}>Use the device camera to check in a student.</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Attendance Records')}>
        <Text style={styles.cardTitle}>View Attendance Records</Text>
        <Text style={styles.text}>See saved attendance history.</Text>
      </TouchableOpacity>
    </View>
  );
}
