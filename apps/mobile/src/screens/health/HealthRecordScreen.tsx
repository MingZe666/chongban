import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { AppButton } from '../../components/ui/AppButton';
import { AppCard } from '../../components/ui/AppCard';
import { AppInput } from '../../components/ui/AppInput';
import { AppSectionTitle } from '../../components/ui/AppSectionTitle';
import { useSubmitHealthRecord } from '../../features/health/hooks/useSubmitHealthRecord';
import { colors, spacing } from '../../theme/tokens';

const schema = z
  .object({
    recordType: z.enum(['vaccine', 'deworming', 'checkup']),
    recordDate: z.string().min(1, '请填写记录日期'),
    recordNotes: z.string().optional(),
    vaccineName: z.string().optional(),
    dewormCategory: z.string().optional(),
    checkupHospital: z.string().optional(),
    checkupDiagnosis: z.string().optional(),
    checkupWeight: z.string().optional(),
  })
  .superRefine((values, ctx) => {
    if (values.recordType === 'vaccine' && !values.vaccineName?.trim()) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: '请填写疫苗名称', path: ['vaccineName'] });
    }
  });

type FormValues = z.infer<typeof schema>;

type Props = {
  token: string;
  selectedPetId: string;
};

export function HealthRecordScreen({ token, selectedPetId }: Props) {
  const { submitHealthRecord } = useSubmitHealthRecord(token, selectedPetId);
  const {
    control,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      recordType: 'vaccine',
      recordDate: new Date().toISOString().slice(0, 10),
      recordNotes: '',
      vaccineName: '三联',
      dewormCategory: '体外',
      checkupHospital: '',
      checkupDiagnosis: '',
      checkupWeight: '',
    },
  });

  const recordType = watch('recordType');

  const submit = handleSubmit(async (values) => {
    if (!selectedPetId.trim()) {
      Alert.alert('提示', '请先在“我的”页面选择默认宠物');
      return;
    }

    try {
      await submitHealthRecord({
        ...values,
        recordNotes: values.recordNotes ?? '',
        vaccineName: values.vaccineName ?? '',
        dewormCategory: values.dewormCategory ?? '',
        checkupHospital: values.checkupHospital ?? '',
        checkupDiagnosis: values.checkupDiagnosis ?? '',
        checkupWeight: values.checkupWeight ?? '',
      });
      Alert.alert('成功', '记录已添加');
    } catch (error: any) {
      Alert.alert('失败', error.message || '无法提交记录');
    }
  });

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <AppCard>
        <Text style={styles.pageTitle}>添加健康记录</Text>
        <Text style={styles.pageSubtitle}>按类型填写关键信息，保存后会进入健康时间轴。</Text>
      </AppCard>

      <AppCard>
        <AppSectionTitle title="记录类型" />
        <View style={styles.rowChip}>
          <Pressable
            style={[styles.typeChip, recordType === 'vaccine' && styles.typeChipActive]}
            onPress={() => setValue('recordType', 'vaccine')}>
            <Text style={[styles.typeChipText, recordType === 'vaccine' && styles.typeChipTextActive]}>疫苗</Text>
          </Pressable>
          <Pressable
            style={[styles.typeChip, recordType === 'deworming' && styles.typeChipActive]}
            onPress={() => setValue('recordType', 'deworming')}>
            <Text style={[styles.typeChipText, recordType === 'deworming' && styles.typeChipTextActive]}>驱虫</Text>
          </Pressable>
          <Pressable
            style={[styles.typeChip, recordType === 'checkup' && styles.typeChipActive]}
            onPress={() => setValue('recordType', 'checkup')}>
            <Text style={[styles.typeChipText, recordType === 'checkup' && styles.typeChipTextActive]}>体检</Text>
          </Pressable>
        </View>

        <Text style={styles.label}>记录日期</Text>
        <Controller
          control={control}
          name="recordDate"
          render={({ field: { value, onChange } }) => (
            <AppInput value={value} onChangeText={onChange} placeholder="记录日期 YYYY-MM-DD" />
          )}
        />

        {recordType === 'vaccine' ? (
          <>
            <Text style={styles.label}>疫苗名称</Text>
            <Controller
              control={control}
              name="vaccineName"
              render={({ field: { value, onChange } }) => (
                <AppInput value={value || ''} onChangeText={onChange} placeholder="疫苗名称" />
              )}
            />
          </>
        ) : null}

        {recordType === 'deworming' ? (
          <>
            <Text style={styles.label}>驱虫类别</Text>
            <Controller
              control={control}
              name="dewormCategory"
              render={({ field: { value, onChange } }) => (
                <AppInput value={value || ''} onChangeText={onChange} placeholder="驱虫类别（体内/体外）" />
              )}
            />
          </>
        ) : null}

        {recordType === 'checkup' ? (
          <>
            <Text style={styles.label}>医院名称</Text>
            <Controller
              control={control}
              name="checkupHospital"
              render={({ field: { value, onChange } }) => (
                <AppInput value={value || ''} onChangeText={onChange} placeholder="医院名称（选填）" />
              )}
            />
            <Text style={styles.label}>诊断结果</Text>
            <Controller
              control={control}
              name="checkupDiagnosis"
              render={({ field: { value, onChange } }) => (
                <AppInput value={value || ''} onChangeText={onChange} placeholder="诊断结果（选填）" />
              )}
            />
            <Text style={styles.label}>体重</Text>
            <Controller
              control={control}
              name="checkupWeight"
              render={({ field: { value, onChange } }) => (
                <AppInput value={value || ''} onChangeText={onChange} placeholder="体重(kg，选填)" keyboardType="decimal-pad" />
              )}
            />
          </>
        ) : null}

        <Text style={styles.label}>备注</Text>
        <Controller
          control={control}
          name="recordNotes"
          render={({ field: { value, onChange } }) => (
            <AppInput value={value || ''} onChangeText={onChange} placeholder="备注（选填）" />
          )}
        />

        {errors.vaccineName ? <Text style={styles.errorText}>{errors.vaccineName.message}</Text> : null}
        {errors.recordDate ? <Text style={styles.errorText}>{errors.recordDate.message}</Text> : null}
        <AppButton title="提交记录" onPress={submit} />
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
  rowChip: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  typeChip: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  typeChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  typeChipText: {
    color: colors.text,
    fontWeight: '600',
  },
  typeChipTextActive: {
    color: colors.background,
  },
  label: {
    color: colors.text,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  errorText: { color: colors.danger, fontSize: 12 },
});
