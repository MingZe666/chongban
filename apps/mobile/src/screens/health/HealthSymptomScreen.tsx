import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../components/ui/AppButton';
import { AppCard } from '../../components/ui/AppCard';
import { AppSectionTitle } from '../../components/ui/AppSectionTitle';
import { request } from '../../services/http';
import { colors, radius, spacing } from '../../theme/tokens';

type Props = {
  token: string;
};

export function HealthSymptomScreen({ token: _token }: Props) {
  const [symptomNodeId, setSymptomNodeId] = useState('');
  const [symptomQuestion, setSymptomQuestion] = useState('点击开始自查');
  const [symptomResult, setSymptomResult] = useState('');

  const start = async () => {
    try {
      const data = await request<{ nodeId: string; question: string }>('/ai-symptom/start', { method: 'GET' });
      setSymptomNodeId(data.nodeId);
      setSymptomQuestion(data.question);
      setSymptomResult('');
    } catch (error: any) {
      Alert.alert('失败', error.message || '无法开始症状自查');
    }
  };

  const answer = async (value: 'yes' | 'no') => {
    if (!symptomNodeId) {
      Alert.alert('提示', '请先点击“开始自查”');
      return;
    }

    try {
      const data = await request<any>('/ai-symptom/answer', {
        method: 'POST',
        body: { nodeId: symptomNodeId, answer: value },
      });

      if (data.done) {
        setSymptomResult(`${data.result.level.toUpperCase()}: ${data.result.advice}`);
      } else {
        setSymptomNodeId(data.nodeId);
        setSymptomQuestion(data.question);
      }
    } catch (error: any) {
      Alert.alert('失败', error.message || '提交答案失败');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <AppCard>
        <Text style={styles.pageTitle}>症状自查</Text>
        <Text style={styles.pageSubtitle}>通过问答快速评估风险，结果仅供参考。</Text>
      </AppCard>

      <AppCard>
        <AppSectionTitle title="症状自查" />
        <AppButton title="开始自查" onPress={start} />

        <View style={styles.questionCard}>
          <Text style={styles.questionLabel}>当前问题</Text>
          <Text style={styles.question}>{symptomQuestion}</Text>
        </View>

        <View style={styles.row}>
          <AppButton title="是" onPress={() => answer('yes')} />
          <AppButton title="否" onPress={() => answer('no')} />
        </View>

        {symptomResult ? (
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>评估结果</Text>
            <Text style={styles.result}>{symptomResult}</Text>
          </View>
        ) : null}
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
  },
  row: { flexDirection: 'row', gap: spacing.sm },
  questionCard: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.md,
    gap: spacing.xs,
    backgroundColor: colors.background,
  },
  questionLabel: {
    color: colors.mutedText,
    fontSize: 12,
  },
  question: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '500',
  },
  resultCard: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.md,
    gap: spacing.xs,
    backgroundColor: colors.surface,
  },
  resultLabel: {
    color: colors.mutedText,
    fontSize: 12,
  },
  result: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
});
