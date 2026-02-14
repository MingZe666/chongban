import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text } from 'react-native';
import { AppButton } from '../../components/ui/AppButton';
import { AppCard } from '../../components/ui/AppCard';
import { AppSectionTitle } from '../../components/ui/AppSectionTitle';
import { useAuthStore } from '../../features/auth/store';
import { ProfileStackParamList } from '../../navigation/ProfileStack';
import { colors, spacing } from '../../theme/tokens';

type Props = NativeStackScreenProps<ProfileStackParamList, 'ProfileAccount'>;

export function ProfileAccountScreen(_props: Props) {
  const clearToken = useAuthStore((state) => state.clearToken);

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <AppCard>
        <AppSectionTitle title="账户设置" />
        <Text style={styles.tip}>退出登录后将返回登录页，默认宠物设置会保留在本地。</Text>
        <AppButton
          title="退出登录"
          variant="danger"
          onPress={() => {
            Alert.alert('确认退出', '确定退出当前账号吗？', [
              { text: '取消', style: 'cancel' },
              { text: '退出', style: 'destructive', onPress: () => clearToken() },
            ]);
          }}
        />
      </AppCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flexGrow: 1,
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  tip: {
    color: colors.mutedText,
  },
});
