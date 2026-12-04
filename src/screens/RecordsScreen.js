import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput } from 'react-native';
import styles from '../appStyles';
import { students } from '../data/mockData';

export default function RecordsScreen() {
  const [query, setQuery] = useState('');

  const filtered = students.filter(student =>
    `${student.name} ${student.id} ${student.section} ${student.email}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  return (
    <ScrollView style={styles.screen} keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>Student Records</Text>
      <Text style={styles.subtitle}>Registered students in the demo database.</Text>

      <TextInput
        style={{
          backgroundColor: '#fff',
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 10,
          padding: 12,
          marginBottom: 12,
        }}
        placeholder="Search by name, ID, section, or email..."
        value={query}
        onChangeText={setQuery}
      />

      {filtered.length === 0 && (
        <Text style={styles.text}>No matching students.</Text>
      )}

      {filtered.map(student => (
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