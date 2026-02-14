import React from 'react';
import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import { colors, radius, spacing } from '../../theme/tokens';

type AppInputProps = TextInputProps;

export function AppInput(props: AppInputProps) {
  return <TextInput style={[styles.input, props.style]} placeholderTextColor={colors.mutedText} {...props} />;
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    color: colors.text,
  },
});
