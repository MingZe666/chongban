import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet } from 'react-native';
import { AppButton } from '../../components/ui/AppButton';
import { AppCard } from '../../components/ui/AppCard';
import { AppInput } from '../../components/ui/AppInput';
import { AppSectionTitle } from '../../components/ui/AppSectionTitle';
import { trackEvent } from '../../services/analytics';
import { usePets } from '../../features/pets/hooks/usePets';
import { usePetStore } from '../../features/pets/store';
import { ProfileStackParamList } from '../../navigation/ProfileStack';
import { colors, spacing } from '../../theme/tokens';

type Props = NativeStackScreenProps<ProfileStackParamList, 'ProfileCreatePet'> & {
  token: string;
};

export function ProfileCreatePetScreen({ token, navigation }: Props) {
  const [petName, setPetName] = useState('');
  const [petBreed, setPetBreed] = useState('');
  const [petBirthday, setPetBirthday] = useState('2024-01-01');
  const [petGender, setPetGender] = useState('female');
  const [petWeight, setPetWeight] = useState('4.8');

  const { createPetAsync, creatingPet } = usePets(token);
  const setDefaultPet = usePetStore((state) => state.setDefaultPet);

  const handleCreatePet = async () => {
    if (!petName.trim()) {
      Alert.alert('提示', '请先输入宠物昵称');
      return;
    }

    try {
      const createdPet = await createPetAsync({
        name: petName.trim(),
        breed: petBreed.trim() || undefined,
        birthday: petBirthday || undefined,
        gender: petGender || undefined,
        weight: petWeight ? Number(petWeight) : undefined,
      });

      await trackEvent({
        token,
        eventName: 'pet_create_success',
        extra: {
          pet_species: petBreed ? 'unknown' : 'unknown',
          pet_weight_kg: petWeight ? Number(petWeight) : null,
        },
      });

      setDefaultPet(createdPet.id, createdPet.name);
      Alert.alert('创建成功', '已新增宠物并设为默认宠物');
      navigation.navigate('ProfilePets');
    } catch (error: any) {
      Alert.alert('创建失败', error.message || '无法创建宠物');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <AppCard>
        <AppSectionTitle title="新增宠物" />
        <AppInput value={petName} onChangeText={setPetName} placeholder="昵称（必填）" />
        <AppInput value={petBreed} onChangeText={setPetBreed} placeholder="品种" />
        <AppInput value={petBirthday} onChangeText={setPetBirthday} placeholder="生日 YYYY-MM-DD" />
        <AppInput value={petGender} onChangeText={setPetGender} placeholder="性别（male/female）" />
        <AppInput value={petWeight} onChangeText={setPetWeight} placeholder="体重(kg)" keyboardType="decimal-pad" />
        <AppButton title={creatingPet ? '创建中...' : '创建宠物'} onPress={handleCreatePet} loading={creatingPet} />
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
});
