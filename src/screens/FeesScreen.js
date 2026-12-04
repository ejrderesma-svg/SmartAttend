import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import styles from '../appStyles';
import { fees } from '../data/mockData';
import { money } from '../utils/helpers';

export default function FeesScreen() {
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.heading}>School Fees</Text>
      <Text style={styles.subtitle}>Activity and event fees for students.</Text>
      {fees.map(fee => (
        <View key={fee.id} style={styles.card}>
          <Text style={styles.cardTitle}>{fee.name}</Text>
          <Text style={styles.text}>Fee ID: {fee.id}</Text>
          <Text style={styles.text}>Amount: {money(fee.amount)}</Text>
          <Text style={styles.text}>Due date: {fee.dueDate}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
