import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import styles from '../appStyles';
import { initialAttendance } from '../data/mockData';
import { loadList, ATTENDANCE_KEY } from '../utils/storage';

export default function AttendanceRecordsScreen() {
  const [records, setRecords] = useState(initialAttendance);
  useEffect(() => { loadList(ATTENDANCE_KEY, initialAttendance).then(setRecords); }, []);
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.heading}>Attendance Records</Text>
      <Text style={styles.subtitle}>{records.length} record(s) saved on this device.</Text>
      {records.map(item => (
        <View key={item.id} style={styles.card}>
          <View style={styles.row}><Text style={styles.cardTitle}>{item.studentName}</Text><Text style={styles.badge}>{item.status}</Text></View>
          <Text style={styles.text}>Student ID: {item.studentId}</Text>
          <Text style={styles.text}>Date: {item.date} • {item.time}</Text>
        </View>
      ))}
      {!records.length && <Text style={styles.text}>No attendance records yet.</Text>}
    </ScrollView>
  );
}
