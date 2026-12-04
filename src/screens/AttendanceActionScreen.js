import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import styles from '../appStyles';
import { students, initialAttendance } from '../data/mockData';
import { loadList, saveList, ATTENDANCE_KEY } from '../utils/storage';
import { todayString, currentTime } from '../utils/helpers';

export default function AttendanceActionScreen() {
  const [studentId, setStudentId] = useState(students[0].id);
  const [attendance, setAttendance] = useState(initialAttendance);

  useEffect(() => { loadList(ATTENDANCE_KEY, initialAttendance).then(setAttendance); }, []);

  async function mark(status) {
    const student = students.find(s => s.id.toLowerCase() === studentId.trim().toLowerCase());
    if (!student) return Alert.alert('Student not found', 'Check the student ID and try again.');

    const alreadyMarked = attendance.some(a => a.studentId === student.id && a.date === todayString());
    if (alreadyMarked) return Alert.alert('Already marked', `${student.name} already has attendance today.`);

    const record = { id: 'ATT-' + Date.now(), studentId: student.id, studentName: student.name, date: todayString(), time: currentTime(), status };
    const updated = [record, ...attendance];
    setAttendance(updated);
    await saveList(ATTENDANCE_KEY, updated);
    Alert.alert('Attendance saved', `${student.name} marked ${status}.`);
  }

  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.heading}>Manual Attendance</Text>
      <Text style={styles.subtitle}>Enter a registered student's ID.</Text>
      <Text style={styles.cardTitle}>Student ID</Text>
      <TextInput value={studentId} onChangeText={setStudentId} placeholder="Example: STU-1001" autoCapitalize="characters" style={styles.input} />
      {students.map(s => <Text key={s.id} style={styles.text}>{s.id} — {s.name}</Text>)}
      <TouchableOpacity style={styles.button} onPress={() => mark('Present')}><Text style={styles.buttonText}>MARK PRESENT</Text></TouchableOpacity>
      <TouchableOpacity style={styles.secondaryButton} onPress={() => mark('Late')}><Text style={styles.secondaryText}>MARK LATE</Text></TouchableOpacity>
    </ScrollView>
  );
}