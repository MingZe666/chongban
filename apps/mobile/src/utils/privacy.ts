export function maskResourceId(value?: string, visiblePrefix = 4, visibleSuffix = 4) {
  if (!value || !value.trim()) {
    return '未选择';
  }

  const normalized = value.trim();
  if (normalized.length <= visiblePrefix + visibleSuffix) {
    return '*'.repeat(normalized.length);
  }

  const prefix = normalized.slice(0, visiblePrefix);
  const suffix = normalized.slice(-visibleSuffix);
  return `${prefix}...${suffix}`;
}
