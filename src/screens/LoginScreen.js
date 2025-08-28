import React, { useState } from 'react';
import {
  View, Text, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator, Alert, TouchableOpacity,
} from 'react-native';
import { colors, spacing, typography } from '../ui/theme';
import Header from '../components/Header';
import Input from '../components/Input';
import Button from '../components/Button';
import { login } from '../api/auth';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
  const nav = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing info', 'Please fill all fields.');
      return;
    }
    try {
      setSubmitting(true);
      await login({ email: email.trim(), password });
      nav.reset({
        index: 0,
        routes: [{ name: 'Tabs' }],
      });
      Alert.alert('Success', 'Signed in successfully.');
    } catch (err) {
      const msg = err?.response?.data?.message || 'Sign in failed. Check your credentials.';
      Alert.alert('Error', String(msg));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.black }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Header />
      <View style={styles.container}>
        <Text style={styles.title}>Sign In</Text>

        <Input placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <Input placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />

        <Button title={submitting ? '' : 'Sign In'} onPress={onSubmit} disabled={submitting} />
        {submitting ? <ActivityIndicator style={{ marginTop: spacing(3) }} color={colors.gray300} /> : null}

        <View style={{ height: spacing(8) }} />

        <Text style={styles.muted}>
          New to Netflix?
          </Text>
        <TouchableOpacity onPress={() => nav.navigate('Signup')}>
          <Text style={styles.signIn}>Sign up now</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: spacing(5) },
  title: { ...typography.h1, marginTop: spacing(10), marginBottom: spacing(5) },
  muted: { ...typography.body, textAlign: 'center', marginTop: spacing(4) },
  signIn: { color: colors.white, fontWeight: '800', textAlign: 'center'},
});