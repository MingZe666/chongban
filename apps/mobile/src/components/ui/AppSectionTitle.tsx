import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors } from '../../theme/tokens';

type AppSectionTitleProps = {
  title: string;
};

export function AppSectionTitle({ title }: AppSectionTitleProps) {
  return <Text style={styles.title}>{title}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
});
