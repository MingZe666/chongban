import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FeedingHomeScreen } from '../screens/feeding/FeedingHomeScreen';
import { FeedingPlannerScreen } from '../screens/feeding/FeedingPlannerScreen';
import { FeedingToolsScreen } from '../screens/feeding/FeedingToolsScreen';

export type FeedingStackParamList = {
  FeedingHome: undefined;
  FeedingPlanner: undefined;
  FeedingTools: undefined;
};

type FeedingStackProps = {
  token: string;
  selectedPetId: string;
  selectedPetName: string;
};

const Stack = createNativeStackNavigator<FeedingStackParamList>();

export function FeedingStack({ token, selectedPetId, selectedPetName }: FeedingStackProps) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="FeedingHome" options={{ title: '喂养中心' }}>
        {(props) => (
          <FeedingHomeScreen
            {...props}
            selectedPetId={selectedPetId}
            selectedPetName={selectedPetName}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="FeedingPlanner" options={{ title: '智能喂养推荐' }}>
        {() => (
          <FeedingPlannerScreen
            token={token}
            selectedPetId={selectedPetId}
            selectedPetName={selectedPetName}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="FeedingTools" options={{ title: '喂养工具' }}>
        {() => <FeedingToolsScreen />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
