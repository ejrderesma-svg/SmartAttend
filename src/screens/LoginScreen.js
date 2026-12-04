import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import styles from '../appStyles';

export default function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  function handleLogin() {
    // Demo-only login. Replace with secure server authentication before deployment.
    if (username.trim() === 'admin' && password === 'admin123') {
      onLogin({ username: 'admin', role: 'Administrator' });
    } else {
      Alert.alert('Login failed', 'Incorrect username or password. Please try again.');
    }
  }

  if (!username.trim() || !password.trim()) {
  Alert.alert("Missing info", "Enter your username and password.");
  return;
}

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#243B67' }}>
      <View style={{ backgroundColor: '#FFFFFF', borderRadius: 20, padding: 24 }}>
        <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#243B67', textAlign: 'center' }}>SmartAttend</Text>
        <Text style={{ textAlign: 'center', color: '#64748B', marginTop: 6, marginBottom: 24 }}>Student Attendance and Payment System</Text>
        <Text style={{ fontWeight: 'bold', color: '#334155' }}>Username</Text>
        <TextInput value={username} onChangeText={setUsername} placeholder="Enter username" autoCapitalize="none" style={styles.input} />
        <Text style={{ fontWeight: 'bold', color: '#334155', marginTop: 8 }}>Password</Text>
        <TextInput value={password} onChangeText={setPassword} placeholder="Enter password" secureTextEntry style={styles.input} />
        <TouchableOpacity onPress={handleLogin} style={[styles.button, { marginTop: 16 }]}>
          <Text style={styles.buttonText}>LOG IN</Text>
        </TouchableOpacity>
        <Text style={{ color: '#64748B', textAlign: 'center', marginTop: 14, fontSize: 12 }}>Demo: admin / admin123</Text>
      </View>
    </KeyboardAvoidingView>
  );
}
