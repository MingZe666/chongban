import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { NavigationProp, ParamListBase } from '@react-navigation/native';
import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../components/ui/AppButton';
import { AppCard } from '../../components/ui/AppCard';
import { AppSectionTitle } from '../../components/ui/AppSectionTitle';
import { HealthStackParamList } from '../../navigation/HealthStack';
import { colors, radius, spacing } from '../../theme/tokens';
import { maskResourceId } from '../../utils/privacy';

type Props = NativeStackScreenProps<HealthStackParamList, 'HealthHome'> & {
  selectedPetId: string;
  selectedPetName: string;
};

export function HealthHomeScreen({ navigation, selectedPetId, selectedPetName }: Props) {
  const hasDefaultPet = Boolean(selectedPetId.trim());
  const parentNavigation = navigation.getParent<NavigationProp<ParamListBase>>();

  const goToProfileTab = () => {
    parentNavigation?.navigate('我的', {
      returnToHealthOnSet: true,
    });
  };

  const guardNavigate = (route: 'HealthTimeline' | 'HealthRecord' | 'HealthLogs' | 'HealthSymptom') => {
    const routeNeedsPet = route === 'HealthTimeline' || route === 'HealthRecord' || route === 'HealthLogs';
    if (routeNeedsPet && !hasDefaultPet) {
      Alert.alert('请先设置默认宠物', '请先到“我的”页面选择默认宠物，再使用该功能。');
      return;
    }
    navigation.navigate(route);
  };

  return (
    <View style={styles.screen}>
      <AppCard>
        <Text style={styles.pageTitle}>健康中心</Text>
        <Text style={styles.pageSubtitle}>把复杂功能拆成独立页面，记录更高效。</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>默认宠物：{selectedPetName || '未选择'}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>宠物ID：{maskResourceId(selectedPetId)}</Text>
        </View>
      </AppCard>

      {!hasDefaultPet ? (
        <AppCard>
          <AppSectionTitle title="优先操作" />
          <Text style={styles.priorityTitle}>先去“我的”页面设置默认宠物</Text>
          <Text style={styles.priorityDesc}>未设置默认宠物时，记录类功能会被禁用，避免无效操作。</Text>
          <AppButton title="去我的页设置默认宠物" onPress={goToProfileTab} />
        </AppCard>
      ) : null}

      <AppCard>
        <AppSectionTitle title="功能入口" />
        <Text style={styles.groupTip}>{hasDefaultPet ? '选择你现在要处理的健康任务。' : '以下入口按可用性排序，灰态为当前不可用。'}</Text>

        <Pressable
          style={[styles.entry, !hasDefaultPet && styles.entryDisabled]}
          disabled={!hasDefaultPet}
          onPress={() => guardNavigate('HealthRecord')}>
          <Text style={styles.entryIcon}>📝</Text>
          <View style={styles.entryTextWrap}>
            <View style={styles.entryTitleRow}>
              <Text style={styles.entryTitle}>添加健康记录</Text>
              <View style={[styles.statusBadge, hasDefaultPet ? styles.statusGood : styles.statusWarn]}>
                <Text style={styles.statusBadgeText}>{hasDefaultPet ? '已就绪' : '需选宠物'}</Text>
              </View>
            </View>
            <Text style={styles.entryDesc}>新增疫苗、驱虫、体检记录</Text>
          </View>
          <Text style={styles.entryArrow}>›</Text>
        </Pressable>

        <Pressable
          style={[styles.entry, !hasDefaultPet && styles.entryDisabled]}
          disabled={!hasDefaultPet}
          onPress={() => guardNavigate('HealthLogs')}>
          <Text style={styles.entryIcon}>💧</Text>
          <View style={styles.entryTextWrap}>
            <View style={styles.entryTitleRow}>
              <Text style={styles.entryTitle}>生理&饮水日志</Text>
              <View style={[styles.statusBadge, hasDefaultPet ? styles.statusGood : styles.statusWarn]}>
                <Text style={styles.statusBadgeText}>{hasDefaultPet ? '可记录' : '需选宠物'}</Text>
              </View>
            </View>
            <Text style={styles.entryDesc}>查看、提交、删除生理和饮水日志</Text>
          </View>
          <Text style={styles.entryArrow}>›</Text>
        </Pressable>

        <Pressable style={styles.entry} onPress={() => guardNavigate('HealthSymptom')}>
          <Text style={styles.entryIcon}>🩺</Text>
          <View style={styles.entryTextWrap}>
            <View style={styles.entryTitleRow}>
              <Text style={styles.entryTitle}>症状自查</Text>
              <View style={[styles.statusBadge, styles.statusNeutral]}>
                <Text style={styles.statusBadgeText}>评估</Text>
              </View>
            </View>
            <Text style={styles.entryDesc}>进入问答式风险评估</Text>
          </View>
          <Text style={styles.entryArrow}>›</Text>
        </Pressable>

        <Pressable
          style={[styles.entry, !hasDefaultPet && styles.entryDisabled]}
          disabled={!hasDefaultPet}
          onPress={() => guardNavigate('HealthTimeline')}>
          <Text style={styles.entryIcon}>📈</Text>
          <View style={styles.entryTextWrap}>
            <View style={styles.entryTitleRow}>
              <Text style={styles.entryTitle}>健康时间轴</Text>
              <View style={[styles.statusBadge, styles.statusNeutral]}>
                <Text style={styles.statusBadgeText}>历史</Text>
              </View>
            </View>
            <Text style={styles.entryDesc}>查看疫苗、驱虫、体检历史</Text>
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
  groupTip: {
    color: colors.mutedText,
    fontSize: 12,
  },
  priorityTitle: {
    color: colors.text,
    fontWeight: '700',
  },
  priorityDesc: {
    color: colors.mutedText,
  },
  entry: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
    padding: spacing.md,
    gap: spacing.xs,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  entryDisabled: {
    opacity: 0.45,
  },
  entryIcon: {
    fontSize: 18,
    marginRight: spacing.sm,
  },
  entryTextWrap: {
    flex: 1,
    gap: spacing.xs,
  },
  entryTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  entryTitle: {
    color: colors.text,
    fontWeight: '700',
  },
  statusBadge: {
    borderRadius: 999,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  statusNeutral: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statusGood: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.success,
  },
  statusWarn: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.danger,
  },
  statusBadgeText: {
    color: colors.text,
    fontSize: 11,
    fontWeight: '600',
  },
  entryDesc: {
    color: colors.mutedText,
  },
  entryArrow: {
    color: colors.mutedText,
    fontSize: 24,
    lineHeight: 24,
    marginLeft: spacing.sm,
  },
});
