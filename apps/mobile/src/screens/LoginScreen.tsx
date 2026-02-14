import React, { useState } from 'react';
import { Alert, Pressable, SafeAreaView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';
import { API_BASE_URL } from '../config/api';
import { useAuthStore } from '../features/auth/store';
import { trackEvent } from '../services/analytics';
import { request } from '../services/http';

type LoginResponse = {
  access_token: string;
};

export function LoginScreen() {
  const [email, setEmail] = useState('test@example.com');
  const [password, setPassword] = useState('123456');
  const [loggingIn, setLoggingIn] = useState(false);
  const setToken = useAuthStore((state) => state.setToken);

  const handleLogin = async () => {
    setLoggingIn(true);
    try {
      const data = await request<LoginResponse>('/auth/login', {
        method: 'POST',
        body: { email, password },
      });

      await trackEvent({
        token: data.access_token,
        eventName: 'auth_login_success',
        extra: {
          login_method: 'password',
        },
      });

      setToken(data.access_token);
      Alert.alert('登录成功', '已进入联调模式');
    } catch (error: any) {
      Alert.alert('登录失败', error.message || '请检查账号密码和后端地址');
    } finally {
      setLoggingIn(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.screen}>
        <Text style={styles.title}>登录联调</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="邮箱"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="密码"
          secureTextEntry
        />
        <Pressable style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>{loggingIn ? '登录中...' : '登录并进入 App'}</Text>
        </Pressable>
        <Text>当前基地址：{API_BASE_URL}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  screen: { flexGrow: 1, padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: '700' },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '600' },
});
