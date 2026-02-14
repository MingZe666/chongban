import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../components/ui/AppButton';
import { AppCard } from '../../components/ui/AppCard';
import { AppEmptyState } from '../../components/ui/AppEmptyState';
import { AppLoading } from '../../components/ui/AppLoading';
import { AppSectionTitle } from '../../components/ui/AppSectionTitle';
import { useHealthProfile } from '../../features/health/hooks/useHealthProfile';
import { colors, radius, spacing } from '../../theme/tokens';
import { maskResourceId } from '../../utils/privacy';

type Props = {
  token: string;
  selectedPetId: string;
  selectedPetName: string;
};

export function HealthTimelineScreen({ token, selectedPetId, selectedPetName }: Props) {
  const [timeline, setTimeline] = useState<Array<{ id: string; date: string; type: string; content: string }>>([]);
  const { loading, loadHealthProfile } = useHealthProfile(token, selectedPetId);

  const load = async () => {
    if (!selectedPetId.trim()) {
      Alert.alert('提示', '请先在“我的”页面选择默认宠物');
      return;
    }

    try {
      const data = await loadHealthProfile();
      const items = [
        ...data.vaccines.map((item, index) => ({
          id: `vaccine-${item.id || index}`,
          date: item.lastDate?.slice(0, 10) || '',
          type: '疫苗',
          content: item.vaccineName,
        })),
        ...data.dewormings.map((item, index) => ({
          id: `deworming-${item.id || index}`,
          date: item.doneAt?.slice(0, 10) || '',
          type: '驱虫',
          content: item.category,
        })),
        ...data.checkups.map((item, index) => ({
          id: `checkup-${item.id || index}`,
          date: item.checkupDate?.slice(0, 10) || '',
          type: '体检',
          content: item.diagnosis || '常规体检',
        })),
      ];
      setTimeline(items);
    } catch (error: any) {
      Alert.alert('加载失败', error.message || '无法获取健康档案');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <AppCard>
        <Text style={styles.pageTitle}>健康时间轴</Text>
        <Text style={styles.pageSubtitle}>按时间查看疫苗、驱虫、体检记录。</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>默认宠物：{selectedPetName || '未选择'}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>宠物ID：{maskResourceId(selectedPetId)}</Text>
        </View>
        <AppButton title={loading ? '加载中...' : '刷新健康时间轴'} loading={loading} onPress={load} />
      </AppCard>

      <AppCard>
        <AppSectionTitle title="记录列表" />
        <Text style={styles.listTip}>如无数据，先去“添加健康记录”创建第一条记录。</Text>
      </AppCard>

      {loading ? <AppLoading /> : null}
      {!loading && timeline.length === 0 ? <AppEmptyState text="暂无健康记录，先添加一条健康记录" /> : null}
      {timeline.map((item) => (
        <AppCard key={item.id}>
          <View style={styles.itemHeader}>
            <Text style={styles.itemType}>{item.type}</Text>
            <Text style={styles.itemDate}>{item.date || '-'}</Text>
          </View>
          <Text style={styles.itemContent}>{item.content}</Text>
        </AppCard>
      ))}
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
  listTip: {
    color: colors.mutedText,
    fontSize: 12,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  itemType: {
    color: colors.text,
    fontWeight: '700',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
  },
  itemDate: {
    color: colors.mutedText,
    fontSize: 12,
  },
  itemContent: {
    color: colors.text,
    marginTop: spacing.xs,
  },
});
