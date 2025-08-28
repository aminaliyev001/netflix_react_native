import React, { useState } from 'react';
import {
  View, Text, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator, Alert, TouchableOpacity,
} from 'react-native';
import { colors, spacing, typography } from '../ui/theme';
import Header from '../components/Header';
import Input from '../components/Input';
import Button from '../components/Button';
import { signUp } from '../api/auth';
import { useNavigation } from '@react-navigation/native';

export default function SignupScreen() {
  const navigation = useNavigation();
  const [username, setUsername] = useState('');
  const [email, setEmail]     = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async () => {
    if (!username.trim() || !email.trim() || !password) {
      Alert.alert('Missing info', 'Please fill all fields.');
      return;
    }
    try {
      setSubmitting(true);
      const res = await signUp({ username: username.trim(), email: email.trim(), password });
      Alert.alert('Success', 'Account created successfully.');
      navigation.replace('Login');
    } catch (err) {
      console.error(err?.response?.data || err.message);
      const msg = err?.response?.data?.message || 'Could not sign up. Please try again.';
      Alert.alert('Sign up failed', String(msg));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.black }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header />
      <View style={styles.container}>
        <Text style={styles.title}>Sign Up</Text>

        <Input placeholder="Username" autoCapitalize="none" value={username} onChangeText={setUsername} />
        <Input placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <Input placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />

        <Button title={submitting ? '' : 'Sign Up'} onPress={onSubmit} disabled={submitting} />
        {submitting ? <ActivityIndicator style={{ marginTop: spacing(3) }} color={colors.gray300} /> : null}

        <View style={{ height: spacing(8) }} />

        <Text style={styles.muted}>
          Already have an account to Netflix?
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.signIn}>Sign in</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: spacing(5) },
  title: { ...typography.h1, marginTop: spacing(10), marginBottom: spacing(5) },
  muted: { ...typography.body, textAlign: 'center', marginTop: spacing(4) },
  signIn: { color: colors.white, fontWeight: '800', textAlign: 'center', marginTop: spacing(1) },
});