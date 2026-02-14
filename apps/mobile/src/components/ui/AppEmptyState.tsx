import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/tokens';

type AppEmptyStateProps = {
  text?: string;
};

export function AppEmptyState({ text = '暂无数据' }: AppEmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
  },
  text: {
    color: colors.mutedText,
  },
});
