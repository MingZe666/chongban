import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import { AppButton } from '../../components/ui/AppButton';
import { AppCard } from '../../components/ui/AppCard';
import { AppSectionTitle } from '../../components/ui/AppSectionTitle';
import { colors, spacing } from '../../theme/tokens';

export function FeedingToolsScreen() {
  const captureByCamera = async (scene: 'scan' | 'archive') => {
    const result = await launchCamera({ mediaType: 'photo' });
    if (result.didCancel) {
      return;
    }

    if (scene === 'scan') {
      Alert.alert('已扫码拍照', '后续可接条码/OCR识别流程');
      return;
    }

    Alert.alert('已拍照留档', '可用于记录本次喂养素材');
  };

  return (
    <View style={styles.screen}>
      <AppCard>
        <Text style={styles.title}>喂养工具</Text>
        <Text style={styles.subTitle}>使用相机能力辅助喂养记录与识别。</Text>
      </AppCard>

      <AppCard>
        <AppSectionTitle title="工具入口" />
        <AppButton title="扫码识别粮包" onPress={() => captureByCamera('scan')} />
        <AppButton title="拍照留档" onPress={() => captureByCamera('archive')} />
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
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
  },
  subTitle: {
    color: colors.mutedText,
  },
});
