import { NavigationProp, ParamListBase } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text } from 'react-native';
import { AppButton } from '../../components/ui/AppButton';
import { AppCard } from '../../components/ui/AppCard';
import { AppSectionTitle } from '../../components/ui/AppSectionTitle';
import { Pet } from '../../features/pets/api';
import { usePets } from '../../features/pets/hooks/usePets';
import { usePetStore } from '../../features/pets/store';
import { ProfileStackParamList } from '../../navigation/ProfileStack';
import { colors, spacing } from '../../theme/tokens';
import { maskResourceId } from '../../utils/privacy';

type Props = NativeStackScreenProps<ProfileStackParamList, 'ProfilePets'> & {
  token: string;
  returnToTabOnSet?: string;
  returnToHealthOnSet?: boolean;
};

export function ProfilePetsScreen({
  token,
  navigation,
  returnToTabOnSet,
  returnToHealthOnSet,
}: Props) {
  const [deletingPetId, setDeletingPetId] = useState('');
  const { pets, loadingPets, refetchPets, deletePetAsync } = usePets(token);

  const selectedPetId = usePetStore((state) => state.selectedPetId);
  const setDefaultPet = usePetStore((state) => state.setDefaultPet);
  const clearDefaultPet = usePetStore((state) => state.clearDefaultPet);

  const tabNavigation = navigation.getParent<NavigationProp<ParamListBase>>();

  const handleReturnFlow = useCallback(() => {
    if (returnToTabOnSet) {
      tabNavigation?.setParams?.({ returnToTabOnSet: undefined, returnToHealthOnSet: false });
      tabNavigation?.navigate(returnToTabOnSet);
      return;
    }

    if (returnToHealthOnSet) {
      tabNavigation?.setParams?.({ returnToHealthOnSet: false });
      tabNavigation?.navigate('健康');
    }
  }, [returnToHealthOnSet, returnToTabOnSet, tabNavigation]);

  const onSelectDefaultPet = useCallback((pet: Pet) => {
    setDefaultPet(pet.id, pet.name);
    handleReturnFlow();
  }, [handleReturnFlow, setDefaultPet]);

  useEffect(() => {
    if (!pets.length) {
      return;
    }

    const selected = pets.find((pet) => pet.id === selectedPetId);
    if (!selected) {
      setDefaultPet(pets[0].id, pets[0].name);
    }
  }, [pets, selectedPetId, setDefaultPet]);

  const handleDeletePet = async (petId: string) => {
    setDeletingPetId(petId);
    try {
      await deletePetAsync(petId);
      const nextPets = pets.filter((pet) => pet.id !== petId);
      if (!nextPets.length) {
        clearDefaultPet();
      } else if (selectedPetId === petId) {
        setDefaultPet(nextPets[0].id, nextPets[0].name);
      }
      Alert.alert('删除成功', '宠物已删除并刷新列表');
    } catch (error: any) {
      Alert.alert('删除失败', error.message || '无法删除宠物');
    } finally {
      setDeletingPetId('');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <AppCard>
        <AppSectionTitle title="宠物列表" />
        <AppButton title={loadingPets ? '加载中...' : '同步宠物列表'} onPress={() => refetchPets()} loading={loadingPets} />
      </AppCard>

      {pets.length === 0 ? <Text style={styles.muted}>暂无宠物，请先到“新增宠物”页面创建。</Text> : null}
      {pets.map((pet) => (
        <AppCard key={pet.id}>
          <Text>昵称：{pet.name}</Text>
          <Text>品种：{pet.breed || '未知'}</Text>
          <Text>体重：{pet.weight ?? '-'} kg</Text>
          <Text>宠物ID：{maskResourceId(pet.id)}</Text>
          <AppButton
            title={pet.id === selectedPetId ? '当前默认宠物' : '设为默认宠物'}
            onPress={() => onSelectDefaultPet(pet)}
            variant={pet.id === selectedPetId ? 'success' : 'primary'}
          />
          <AppButton
            title={deletingPetId === pet.id ? '删除中...' : '删除宠物'}
            onPress={() =>
              Alert.alert('确认删除', `确定删除宠物 ${pet.name} 吗？`, [
                { text: '取消', style: 'cancel' },
                { text: '删除', style: 'destructive', onPress: () => handleDeletePet(pet.id) },
              ])
            }
            variant="danger"
            disabled={deletingPetId === pet.id}
          />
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
  },
  muted: {
    color: colors.mutedText,
  },
});
