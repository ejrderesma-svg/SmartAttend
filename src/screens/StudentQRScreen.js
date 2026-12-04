import React, { useState } from 'react';
import { View, Text, TextInput, Alert } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import styles from '../appStyles';
import { students } from '../data/mockData';

export default function StudentQRScreen() {
  const [studentId, setStudentId] = useState(students[0].id);
  const student = students.find(s => s.id === studentId.trim());
  return (
    <View style={[styles.screen, { alignItems: 'center' }]}>
      <Text style={styles.heading}>Student QR Code</Text>
      <Text style={styles.subtitle}>Enter a registered student ID.</Text>
      <TextInput value={studentId} onChangeText={setStudentId} style={[styles.input, { width: '100%' }]} autoCapitalize="characters" />
      {student ? (
        <View style={[styles.card, { alignItems: 'center', width: '100%', padding: 25 }]}>
          <QRCode value={student.id} size={190} />
          <Text style={[styles.cardTitle, { marginTop: 18 }]}>{student.name}</Text>
          <Text style={styles.text}>{student.id}</Text>
          <Text style={styles.text}>{student.section}</Text>
        </View>
      ) : <Text style={styles.text}>Student ID not found.</Text>}
    </View>
  );
}
