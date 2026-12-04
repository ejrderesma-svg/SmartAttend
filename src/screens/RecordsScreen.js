import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import styles from '../appStyles';
import { students } from '../data/mockData';

export default function RecordsScreen() {
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.heading}>Student Records</Text>
      <Text style={styles.subtitle}>Registered students in the demo database.</Text>
      {students.map(student => (
        <View key={student.id} style={styles.card}>
          <Text style={styles.cardTitle}>{student.name}</Text>
          <Text style={styles.text}>Student ID: {student.id}</Text>
          <Text style={styles.text}>Section: {student.section}</Text>
          <Text style={styles.text}>Email: {student.email}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
