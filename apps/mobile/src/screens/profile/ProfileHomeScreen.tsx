import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppCard } from '../../components/ui/AppCard';
import { AppSectionTitle } from '../../components/ui/AppSectionTitle';
import { usePetStore } from '../../features/pets/store';
import { ProfileStackParamList } from '../../navigation/ProfileStack';
import { colors, radius, spacing } from '../../theme/tokens';
import { maskResourceId } from '../../utils/privacy';

type Props = NativeStackScreenProps<ProfileStackParamList, 'ProfileHome'>;

export function ProfileHomeScreen({ navigation }: Props) {
  const selectedPetId = usePetStore((state) => state.selectedPetId);
  const selectedPetName = usePetStore((state) => state.selectedPetName);

  return (
    <View style={styles.screen}>
      <AppCard>
        <Text style={styles.pageTitle}>我的中心</Text>
        <Text style={styles.pageSubtitle}>将宠物管理、创建和账户设置拆分为独立页面。</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>默认宠物：{selectedPetName || '未选择'}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>宠物ID：{maskResourceId(selectedPetId)}</Text>
        </View>
      </AppCard>

      <AppCard>
        <AppSectionTitle title="功能入口" />
        <Pressable style={styles.entry} onPress={() => navigation.navigate('ProfilePets')}>
          <Text style={styles.entryIcon}>🐾</Text>
          <View style={styles.entryTextWrap}>
            <Text style={styles.entryTitle}>宠物列表管理</Text>
            <Text style={styles.entryDesc}>查看、设默认、删除宠物</Text>
          </View>
          <Text style={styles.entryArrow}>›</Text>
        </Pressable>
        <Pressable style={styles.entry} onPress={() => navigation.navigate('ProfileCreatePet')}>
          <Text style={styles.entryIcon}>➕</Text>
          <View style={styles.entryTextWrap}>
            <Text style={styles.entryTitle}>新增宠物</Text>
            <Text style={styles.entryDesc}>录入宠物基础信息并创建</Text>
          </View>
          <Text style={styles.entryArrow}>›</Text>
        </Pressable>
        <Pressable style={styles.entry} onPress={() => navigation.navigate('ProfileAccount')}>
          <Text style={styles.entryIcon}>⚙️</Text>
          <View style={styles.entryTextWrap}>
            <Text style={styles.entryTitle}>账户设置</Text>
            <Text style={styles.entryDesc}>退出登录等账户操作</Text>
          </View>
          <Text style={styles.entryArrow}>›</Text>
        </Pressable>
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  pageTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
  },
  pageSubtitle: {
    color: colors.mutedText,
  },
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.background,
  },
  badgeText: {
    color: colors.mutedText,
    fontSize: 12,
  },
  entry: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  entryIcon: {
    fontSize: 18,
  },
  entryTextWrap: {
    flex: 1,
    gap: spacing.xs,
  },
  entryTitle: {
    color: colors.text,
    fontWeight: '700',
  },
  entryDesc: {
    color: colors.mutedText,
  },
  entryArrow: {
    color: colors.mutedText,
    fontSize: 24,
    lineHeight: 24,
  },
});
