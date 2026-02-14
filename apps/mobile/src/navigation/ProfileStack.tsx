import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProfileAccountScreen } from '../screens/profile/ProfileAccountScreen';
import { ProfileCreatePetScreen } from '../screens/profile/ProfileCreatePetScreen';
import { ProfileHomeScreen } from '../screens/profile/ProfileHomeScreen';
import { ProfilePetsScreen } from '../screens/profile/ProfilePetsScreen';

export type ProfileStackParamList = {
  ProfileHome: undefined;
  ProfilePets: undefined;
  ProfileCreatePet: undefined;
  ProfileAccount: undefined;
};

type ProfileStackProps = {
  token: string;
  routeParams?: {
    returnToTabOnSet?: string;
    returnToHealthOnSet?: boolean;
  };
};

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export function ProfileStack({ token, routeParams }: ProfileStackProps) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ProfileHome" options={{ title: '我的中心' }}>
        {(props) => <ProfileHomeScreen {...props} />}
      </Stack.Screen>
      <Stack.Screen name="ProfilePets" options={{ title: '宠物列表管理' }}>
        {(props) => (
          <ProfilePetsScreen
            {...props}
            token={token}
            returnToTabOnSet={routeParams?.returnToTabOnSet}
            returnToHealthOnSet={routeParams?.returnToHealthOnSet}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="ProfileCreatePet" options={{ title: '新增宠物' }}>
        {(props) => <ProfileCreatePetScreen {...props} token={token} />}
      </Stack.Screen>
      <Stack.Screen name="ProfileAccount" options={{ title: '账户设置' }}>
        {(props) => <ProfileAccountScreen {...props} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
