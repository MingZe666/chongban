import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HealthHomeScreen } from '../screens/health/HealthHomeScreen';
import { HealthLogsScreen } from '../screens/health/HealthLogsScreen';
import { HealthRecordScreen } from '../screens/health/HealthRecordScreen';
import { HealthSymptomScreen } from '../screens/health/HealthSymptomScreen';
import { HealthTimelineScreen } from '../screens/health/HealthTimelineScreen';

export type HealthStackParamList = {
  HealthHome: undefined;
  HealthTimeline: undefined;
  HealthRecord: undefined;
  HealthLogs: undefined;
  HealthSymptom: undefined;
};

type HealthStackProps = {
  token: string;
  selectedPetId: string;
  selectedPetName: string;
};

const Stack = createNativeStackNavigator<HealthStackParamList>();

export function HealthStack({ token, selectedPetId, selectedPetName }: HealthStackProps) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HealthHome" options={{ title: '健康中心' }}>
        {(props) => (
          <HealthHomeScreen
            {...props}
            selectedPetName={selectedPetName}
            selectedPetId={selectedPetId}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="HealthTimeline" options={{ title: '健康时间轴' }}>
        {() => <HealthTimelineScreen token={token} selectedPetId={selectedPetId} selectedPetName={selectedPetName} />}
      </Stack.Screen>
      <Stack.Screen name="HealthRecord" options={{ title: '健康记录添加' }}>
        {() => <HealthRecordScreen token={token} selectedPetId={selectedPetId} />}
      </Stack.Screen>
      <Stack.Screen name="HealthLogs" options={{ title: '生理与饮水日志' }}>
        {() => <HealthLogsScreen token={token} selectedPetId={selectedPetId} />}
      </Stack.Screen>
      <Stack.Screen name="HealthSymptom" options={{ title: '症状自查' }}>
        {() => <HealthSymptomScreen token={token} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
