import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { usePetStore } from '../features/pets/store';
import { FeedingStack } from './FeedingStack';
import { HealthStack } from './HealthStack';
import { ProfileStack } from './ProfileStack';

type RootTabsProps = {
  token: string;
};

const Tab = createBottomTabNavigator();

export function RootTabs({ token }: RootTabsProps) {
  const selectedPetId = usePetStore((state) => state.selectedPetId);
  const selectedPetName = usePetStore((state) => state.selectedPetName);

  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="健康">
        {() => (
          <HealthStack
            token={token}
            selectedPetId={selectedPetId}
            selectedPetName={selectedPetName}
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="喂养">
        {() => (
          <FeedingStack
            token={token}
            selectedPetId={selectedPetId}
            selectedPetName={selectedPetName}
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="我的">
        {({ route }) => (
          <ProfileStack
            token={token}
            routeParams={(route.params as { returnToTabOnSet?: string; returnToHealthOnSet?: boolean }) || {}}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
