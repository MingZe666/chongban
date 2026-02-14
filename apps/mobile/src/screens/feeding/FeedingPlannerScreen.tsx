import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../components/ui/AppButton';
import { AppCard } from '../../components/ui/AppCard';
import { AppLoading } from '../../components/ui/AppLoading';
import { AppSectionTitle } from '../../components/ui/AppSectionTitle';
import { useFeedingRecommendation } from '../../features/feeding/hooks/useFeedingRecommendation';
import { trackEvent } from '../../services/analytics';
import { colors, radius, spacing } from '../../theme/tokens';

type Props = {
  token: string;
  selectedPetId: string;
  selectedPetName: string;
};

export function FeedingPlannerScreen({ token, selectedPetId, selectedPetName }: Props) {
  const [mode, setMode] = useState<'commercial' | 'homemade'>('commercial');
  const [mealCount, setMealCount] = useState<2 | 3>(2);

  const [der, setDer] = useState<number | null>(null);
  const [dailyTotalGram, setDailyTotalGram] = useState<number | null>(null);
  const [perMealGrams, setPerMealGrams] = useState<number[]>([]);
  const [recommendation, setRecommendation] = useState('');

  const [hasGenerated, setHasGenerated] = useState(false);
  const [resultStale, setResultStale] = useState(false);

  const petId = selectedPetId;
  const { loading, generateRecommendation } = useFeedingRecommendation(token, petId);

  const markResultAsStale = () => {
    if (hasGenerated) {
      setResultStale(true);
    }
  };

  const onModeChange = (nextMode: 'commercial' | 'homemade') => {
    if (mode === nextMode) return;
    setMode(nextMode);
    markResultAsStale();
    trackEvent({ token, petId, eventName: 'feeding_mode_switch', extra: { mode: nextMode } });
  };

  const onMealCountChange = (nextMealCount: 2 | 3) => {
    if (mealCount === nextMealCount) return;
    setMealCount(nextMealCount);
    markResultAsStale();
    trackEvent({ token, petId, eventName: 'feeding_mealcount_switch', extra: { meal_count: nextMealCount } });
  };

  const calculateDerAndRecommend = async () => {
    if (!petId.trim()) {
      Alert.alert('提示', '请先在“我的”页面选择默认宠物');
      return;
    }

    try {
      await trackEvent({
        token,
        petId,
        eventName: 'feeding_generate_click',
        extra: { recommendation_mode: mode, meal_count: mealCount },
      });

      const data = await generateRecommendation({ mealCount, mode });
      setDer(data.der);
      setDailyTotalGram(data.dailyTotalGram);
      setPerMealGrams(data.perMealGrams || []);
      setRecommendation(data.recommendation);
      setHasGenerated(true);
      setResultStale(false);

      await trackEvent({
        token,
        petId,
        eventName: 'feeding_generate_success',
        extra: {
          recommendation_mode: mode,
          der_kcal: data.der,
          meal_count: data.mealCount,
          daily_total_gram: data.dailyTotalGram,
        },
      });
    } catch (error: any) {
      await trackEvent({
        token,
        petId,
        eventName: 'feeding_generate_fail',
        extra: {
          recommendation_mode: mode,
          meal_count: mealCount,
          message: error?.message || 'DER 计算失败',
        },
      });
      Alert.alert('生成失败', '请检查网络或宠物档案后重试');
    }
  };

  const canAccept = hasGenerated && !resultStale && Boolean(der);

  const acceptRecommendation = async () => {
    if (!petId.trim() || !der || !canAccept) {
      Alert.alert('提示', '请先生成最新喂养推荐');
      return;
    }

    await trackEvent({
      token,
      petId,
      eventName: 'feeding_accept_click',
      extra: { recommendation_mode: mode, estimated_intake_kcal: der, meal_count: mealCount },
    });

    await trackEvent({
      token,
      petId,
      eventName: 'feeding_accept_success',
      extra: { recommendation_mode: mode, estimated_intake_kcal: der, meal_count: mealCount },
    });

    Alert.alert('已采用', '已记录本次喂养方案');
  };

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <AppCard>
        <Text style={styles.title}>智能喂养推荐</Text>
        <Text style={styles.subTitle}>默认宠物：{selectedPetName || '未选择'}</Text>
      </AppCard>

      <AppCard>
        <AppSectionTitle title="喂养参数" />
        <View style={styles.row}>
          <Pressable style={[styles.tabButton, mode === 'commercial' && styles.tabButtonActive]} onPress={() => onModeChange('commercial')}>
            <Text style={styles.tabButtonText}>商业宠粮</Text>
          </Pressable>
          <Pressable style={[styles.tabButton, mode === 'homemade' && styles.tabButtonActive]} onPress={() => onModeChange('homemade')}>
            <Text style={styles.tabButtonText}>自制菜单</Text>
          </Pressable>
        </View>

        <View style={styles.row}>
          <Pressable style={[styles.tabButton, mealCount === 2 && styles.tabButtonActive]} onPress={() => onMealCountChange(2)}>
            <Text style={styles.tabButtonText}>2 餐</Text>
          </Pressable>
          <Pressable style={[styles.tabButton, mealCount === 3 && styles.tabButtonActive]} onPress={() => onMealCountChange(3)}>
            <Text style={styles.tabButtonText}>3 餐</Text>
          </Pressable>
        </View>

        <AppButton title={loading ? '计算中...' : '生成喂养推荐'} loading={loading} onPress={calculateDerAndRecommend} />
      </AppCard>

      <AppCard>
        <AppSectionTitle title="推荐结果" />
        {loading ? <AppLoading /> : null}
        {!loading && resultStale ? <Text style={styles.staleTip}>参数已变更，当前结果已过期，请重新生成。</Text> : null}

        <View style={styles.kpiGrid}>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>每日热量（DER）</Text>
            <Text style={styles.kpiValue}>{der ? `${der.toFixed(2)} kcal` : '--'}</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>每日总量</Text>
            <Text style={styles.kpiValue}>{dailyTotalGram ? `${dailyTotalGram.toFixed(0)} g` : '--'}</Text>
          </View>
        </View>

        <View style={styles.kpiCard}>
          <Text style={styles.kpiLabel}>每餐分配</Text>
          <Text style={styles.kpiValueSmall}>
            {perMealGrams.length
              ? perMealGrams.map((gram, index) => `第${index + 1}餐 ${gram.toFixed(0)}g`).join(' / ')
              : '未生成'}
          </Text>
        </View>

        <Text style={styles.recommendText}>{recommendation || '请先生成喂养推荐'}</Text>
      </AppCard>

      <AppCard>
        <AppSectionTitle title="执行操作" />
        <AppButton title="采用并保存" disabled={!canAccept} onPress={acceptRecommendation} />
        <AppButton title="重新计算" onPress={calculateDerAndRecommend} />
      </AppCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flexGrow: 1, padding: spacing.lg, gap: spacing.md },
  title: { color: colors.text, fontSize: 20, fontWeight: '700' },
  subTitle: { color: colors.mutedText },
  row: { flexDirection: 'row', gap: spacing.sm },
  tabButton: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  tabButtonActive: { backgroundColor: colors.primaryDark },
  tabButtonText: { color: colors.background, fontWeight: '600' },
  staleTip: { color: colors.danger, fontSize: 12 },
  kpiGrid: { flexDirection: 'row', gap: spacing.sm },
  kpiCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.md,
    backgroundColor: colors.background,
    gap: spacing.xs,
  },
  kpiLabel: { color: colors.mutedText, fontSize: 12 },
  kpiValue: { color: colors.text, fontSize: 18, fontWeight: '700' },
  kpiValueSmall: { color: colors.text, fontSize: 14, fontWeight: '600' },
  recommendText: { color: colors.text, fontSize: 14, lineHeight: 20 },
});
