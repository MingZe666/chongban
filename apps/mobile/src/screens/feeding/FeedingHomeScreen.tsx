import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { NavigationProp, ParamListBase } from '@react-navigation/native';
import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../components/ui/AppButton';
import { AppCard } from '../../components/ui/AppCard';
import { AppSectionTitle } from '../../components/ui/AppSectionTitle';
import { FeedingStackParamList } from '../../navigation/FeedingStack';
import { colors, radius, spacing } from '../../theme/tokens';
import { maskResourceId } from '../../utils/privacy';

type Props = NativeStackScreenProps<FeedingStackParamList, 'FeedingHome'> & {
  selectedPetId: string;
  selectedPetName: string;
};

export function FeedingHomeScreen({ navigation, selectedPetId, selectedPetName }: Props) {
  const hasDefaultPet = Boolean(selectedPetId.trim());
  const parentNavigation = navigation.getParent<NavigationProp<ParamListBase>>();

  const goToProfileTab = () => {
    parentNavigation?.navigate('我的', {
      returnToTabOnSet: '喂养',
    });
  };

  const guardNavigate = (route: 'FeedingPlanner' | 'FeedingTools') => {
    const routeNeedsPet = route === 'FeedingPlanner';
    if (routeNeedsPet && !hasDefaultPet) {
      Alert.alert('请先设置默认宠物', '请先到“我的”页面选择默认宠物，再使用智能推荐。');
      return;
    }
    navigation.navigate(route);
  };

  return (
    <View style={styles.screen}>
      <AppCard>
        <Text style={styles.pageTitle}>喂养中心</Text>
        <Text style={styles.pageSubtitle}>把推荐、执行和工具拆分，减少单页复杂度。</Text>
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
          <Text style={styles.priorityDesc}>未设置默认宠物时，智能推荐入口会被禁用，避免无效操作。</Text>
          <AppButton title="去我的页设置默认宠物" onPress={goToProfileTab} />
        </AppCard>
      ) : null}

      <AppCard>
        <AppSectionTitle title="功能入口" />
        <Text style={styles.groupTip}>{hasDefaultPet ? '选择你现在要处理的喂养任务。' : '以下入口按可用性排序，灰态为当前不可用。'}</Text>

        <Pressable
          style={[styles.entry, !hasDefaultPet && styles.entryDisabled]}
          disabled={!hasDefaultPet}
          onPress={() => guardNavigate('FeedingPlanner')}>
          <Text style={styles.entryIcon}>🍽️</Text>
          <View style={styles.entryTextWrap}>
            <View style={styles.entryTitleRow}>
              <Text style={styles.entryTitle}>智能喂养推荐</Text>
              <View style={[styles.statusBadge, hasDefaultPet ? styles.statusGood : styles.statusWarn]}>
                <Text style={styles.statusBadgeText}>{hasDefaultPet ? '已就绪' : '需选宠物'}</Text>
              </View>
            </View>
            <Text style={styles.entryDesc}>设置模式与餐次，生成 DER、克重与每餐分配</Text>
          </View>
          <Text style={styles.entryArrow}>›</Text>
        </Pressable>

        <Pressable style={styles.entry} onPress={() => guardNavigate('FeedingTools')}>
          <Text style={styles.entryIcon}>📷</Text>
          <View style={styles.entryTextWrap}>
            <View style={styles.entryTitleRow}>
              <Text style={styles.entryTitle}>扫码与拍照留档</Text>
              <View style={[styles.statusBadge, styles.statusNeutral]}>
                <Text style={styles.statusBadgeText}>工具</Text>
              </View>
            </View>
            <Text style={styles.entryDesc}>扫码识别粮包或拍照记录喂养素材</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  entryDisabled: {
    opacity: 0.45,
  },
  entryIcon: {
    fontSize: 18,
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
  },
});
