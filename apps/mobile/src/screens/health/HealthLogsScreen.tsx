import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../components/ui/AppButton';
import { AppCard } from '../../components/ui/AppCard';
import { AppEmptyState } from '../../components/ui/AppEmptyState';
import { AppInput } from '../../components/ui/AppInput';
import { AppLoading } from '../../components/ui/AppLoading';
import { AppSectionTitle } from '../../components/ui/AppSectionTitle';
import { useHealthLogs } from '../../features/health/hooks/useHealthLogs';
import { colors, spacing } from '../../theme/tokens';
import { maskResourceId } from '../../utils/privacy';

type Props = {
  token: string;
  selectedPetId: string;
};

export function HealthLogsScreen({ token, selectedPetId }: Props) {
  const [water, setWater] = useState('500');
  const [logType, setLogType] = useState('stool');
  const [logColor, setLogColor] = useState('brown');
  const [logShape, setLogShape] = useState('soft');
  const [logBristolScore, setLogBristolScore] = useState('6');
  const [logOccurredAt, setLogOccurredAt] = useState(new Date().toISOString().slice(0, 16));
  const [logNotes, setLogNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [physLogs, setPhysLogs] = useState<any[]>([]);
  const [waterLogs, setWaterLogs] = useState<any[]>([]);
  const { loadHealthLogs, createPhysiologicalLog, createWaterLog, deletePhysLog, deleteWaterLog } = useHealthLogs(token, selectedPetId);

  const loadToday = async () => {
    if (!selectedPetId.trim()) {
      Alert.alert('提示', '请先在“我的”页面选择默认宠物');
      return;
    }

    setLoading(true);
    try {
      const date = new Date().toISOString().slice(0, 10);
      const data = await loadHealthLogs({ date });
      setPhysLogs(data.physLogs);
      setWaterLogs(data.waterLogs);
    } catch (error: any) {
      Alert.alert('加载失败', error.message || '无法获取日志记录');
    } finally {
      setLoading(false);
    }
  };

  const submitWater = async () => {
    if (!selectedPetId.trim()) {
      Alert.alert('提示', '请先在“我的”页面选择默认宠物');
      return;
    }

    try {
      await createWaterLog({
        amountMl: Number(water),
        source: 'bowl',
        recordedAt: new Date().toISOString(),
      });
      Alert.alert('成功', `已记录 ${water}ml`);
      await loadToday();
    } catch (error: any) {
      Alert.alert('失败', error.message || '饮水记录失败');
    }
  };

  const submitPhysiologicalLog = async () => {
    if (!selectedPetId.trim()) {
      Alert.alert('提示', '请先在“我的”页面选择默认宠物');
      return;
    }

    if (!logType.trim()) {
      Alert.alert('提示', '请填写日志类型');
      return;
    }

    try {
      await createPhysiologicalLog({
        type: logType.trim(),
        color: logColor.trim() || undefined,
        shape: logShape.trim() || undefined,
        bristolScore: logBristolScore.trim() ? Number(logBristolScore) : undefined,
        occurredAt: logOccurredAt.trim() ? new Date(logOccurredAt).toISOString() : new Date().toISOString(),
        notes: logNotes.trim() || undefined,
      });
      setLogNotes('');
      Alert.alert('成功', '生理日志已记录');
      await loadToday();
    } catch (error: any) {
      Alert.alert('失败', error.message || '生理日志记录失败');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <AppCard>
        <Text style={styles.pageTitle}>生理与饮水日志</Text>
        <Text style={styles.pageSubtitle}>记录越完整，健康趋势判断越准确。</Text>
        <View style={styles.petBadge}>
          <Text style={styles.petBadgeText}>当前宠物ID：{maskResourceId(selectedPetId)}</Text>
        </View>
        <AppButton title={loading ? '加载中...' : '查看今日日志'} loading={loading} onPress={loadToday} />
      </AppCard>

      <AppCard>
        <AppSectionTitle title="生理日志添加" />
        <Text style={styles.sectionTip}>建议按真实发生时间填写，便于后续时间轴追踪。</Text>
        <Text style={styles.label}>日志类型</Text>
        <AppInput value={logType} onChangeText={setLogType} placeholder="日志类型（如 stool/vomit）" />
        <Text style={styles.label}>颜色</Text>
        <AppInput value={logColor} onChangeText={setLogColor} placeholder="颜色（选填）" />
        <Text style={styles.label}>形态</Text>
        <AppInput value={logShape} onChangeText={setLogShape} placeholder="形态（选填）" />
        <Text style={styles.label}>Bristol 分级</Text>
        <AppInput value={logBristolScore} onChangeText={setLogBristolScore} placeholder="Bristol 分级（选填）" keyboardType="numeric" />
        <Text style={styles.label}>发生时间</Text>
        <AppInput value={logOccurredAt} onChangeText={setLogOccurredAt} placeholder="发生时间 YYYY-MM-DDTHH:mm" />
        <Text style={styles.label}>备注</Text>
        <AppInput value={logNotes} onChangeText={setLogNotes} placeholder="备注（选填）" />
        <AppButton title="提交生理日志" onPress={submitPhysiologicalLog} />
      </AppCard>

      <AppCard>
        <AppSectionTitle title="饮水打卡" />
        <Text style={styles.sectionTip}>可先点快捷量，再微调输入框。</Text>
        <View style={styles.quickRow}>
          {[300, 500, 700].map((amount) => (
            <Pressable key={amount} style={styles.quickChip} onPress={() => setWater(String(amount))}>
              <Text style={styles.quickChipText}>{amount}ml</Text>
            </Pressable>
          ))}
        </View>
        <AppInput value={water} onChangeText={setWater} placeholder="饮水毫升" keyboardType="numeric" />
        <AppButton title="饮水打卡" onPress={submitWater} />
      </AppCard>

      <AppCard>
        <AppSectionTitle title="生理日志" />
        {loading ? <AppLoading /> : null}
        {!loading && physLogs.length === 0 ? <AppEmptyState text="暂无生理日志" /> : null}
        {physLogs.map((log) => (
          <View key={log.id} style={styles.logCard}>
            <View style={styles.logHead}>
              <Text style={styles.logTitle}>{log.type || '生理记录'}</Text>
              <Text style={styles.logTime}>{log.occurredAt?.slice(0, 16).replace('T', ' ') || '-'}</Text>
            </View>
            <Text style={styles.logMeta}>颜色：{log.color || '-'} · 形态：{log.shape || '-'} · Bristol：{log.bristolScore ?? '-'}</Text>
            <Text style={styles.logMeta}>备注：{log.notes || '-'}</Text>
            <AppButton title="删除" variant="danger" onPress={() => deletePhysLog(log.id).then(loadToday)} />
          </View>
        ))}
      </AppCard>

      <AppCard>
        <AppSectionTitle title="饮水记录" />
        {loading ? <AppLoading /> : null}
        {!loading && waterLogs.length === 0 ? <AppEmptyState text="暂无饮水记录" /> : null}
        {waterLogs.map((log) => (
          <View key={log.id} style={styles.logCard}>
            <View style={styles.logHead}>
              <Text style={styles.logTitle}>饮水 {log.amountMl}ml</Text>
              <Text style={styles.logTime}>{log.recordedAt?.slice(0, 16).replace('T', ' ') || '-'}</Text>
            </View>
            <Text style={styles.logMeta}>来源：{log.source || '-'} · 备注：{log.note || '-'}</Text>
            <AppButton title="删除" variant="danger" onPress={() => deleteWaterLog(log.id).then(loadToday)} />
          </View>
        ))}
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
  pageTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
  },
  pageSubtitle: {
    color: colors.mutedText,
    marginBottom: spacing.xs,
  },
  petBadge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.background,
  },
  petBadgeText: {
    color: colors.mutedText,
    fontSize: 12,
  },
  sectionTip: {
    color: colors.mutedText,
    fontSize: 12,
  },
  label: {
    color: colors.text,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  quickRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  quickChip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.background,
  },
  quickChipText: {
    color: colors.text,
    fontWeight: '600',
  },
  logCard: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: spacing.md,
    gap: spacing.sm,
    backgroundColor: colors.background,
  },
  logHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  logTitle: {
    color: colors.text,
    fontWeight: '700',
    flexShrink: 1,
  },
  logTime: {
    color: colors.mutedText,
    fontSize: 12,
  },
  logMeta: {
    color: colors.mutedText,
  },
});
