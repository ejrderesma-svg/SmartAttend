import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import styles from '../appStyles';
import { students, initialAttendance } from '../data/mockData';
import { loadList, saveList, ATTENDANCE_KEY } from '../utils/storage';
import { todayString, currentTime } from '../utils/helpers';

export default function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [lastResult, setLastResult] = useState('');
  const [records, setRecords] = useState(initialAttendance);

  useEffect(() => { loadList(ATTENDANCE_KEY, initialAttendance).then(setRecords); }, []);

  async function onBarcodeScanned({ data }) {
    if (scanned) return;
    setScanned(true);
    const student = students.find(s => s.id === data.trim());
    if (!student) {
      setLastResult('Unknown student QR code: ' + data);
      Alert.alert('Student not found', 'This QR code is not registered in the demo student list.');
      return;
    }
    const record = { id: 'ATT-' + Date.now(), studentId: student.id, studentName: student.name, date: todayString(), time: currentTime(), status: 'Present' };
    const updated = [record, ...records];
    setRecords(updated);
    await saveList(ATTENDANCE_KEY, updated);
    setLastResult(`${student.name} successfully checked in.`);
    Alert.alert('Attendance recorded', `${student.name} is marked Present.`);
  }

  if (!permission) return <View style={styles.screen}><Text>Checking camera permission...</Text></View>;
  if (!permission.granted) return (
    <View style={styles.screen}>
      <Text style={styles.heading}>QR Scanner</Text>
      <Text style={styles.subtitle}>Camera access is needed to scan student QR codes.</Text>
      <TouchableOpacity style={styles.button} onPress={requestPermission}><Text style={styles.buttonText}>ALLOW CAMERA</Text></TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Scan Student QR</Text>
      <Text style={styles.subtitle}>Place the student's QR code inside the camera frame.</Text>
      <View style={{ height: 330, overflow: 'hidden', borderRadius: 16 }}>
        <CameraView style={{ flex: 1 }} facing="back" onBarcodeScanned={scanned ? undefined : onBarcodeScanned} barcodeScannerSettings={{ barcodeTypes: ['qr'] }} />
      </View>
      {!!lastResult && <Text style={[styles.card, styles.text, { marginTop: 14 }]}>{lastResult}</Text>}
      <TouchableOpacity style={styles.button} onPress={() => { setScanned(false); setLastResult(''); }}><Text style={styles.buttonText}>SCAN AGAIN</Text></TouchableOpacity>
    </View>
  );
}
