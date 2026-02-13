import React, { useMemo, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import { request } from './src/services/http';

const Tab = createBottomTabNavigator();

type LoginResponse = {
  access_token: string;
};

type Pet = {
  id: string;
  name: string;
  breed?: string;
  weight?: number;
};

type ProfileScreenProps = {
  token: string;
};

function ProfileScreen({ token }: ProfileScreenProps) {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [deletingPetId, setDeletingPetId] = useState('');
  const [petName, setPetName] = useState('');
  const [petBreed, setPetBreed] = useState('');
  const [petBirthday, setPetBirthday] = useState('2024-01-01');
  const [petGender, setPetGender] = useState('female');
  const [petWeight, setPetWeight] = useState('4.8');

  const loadPets = async () => {
    setLoading(true);
    try {
      const data = await request<Pet[]>('/pets', {
        method: 'GET',
        token,
      });
      setPets(data);
    } catch (error: any) {
      Alert.alert('加载失败', error.message || '无法获取宠物列表');
    } finally {
      setLoading(false);
    }
  };

  const createPet = async () => {
    if (!petName.trim()) {
      Alert.alert('提示', '请先输入宠物昵称');
      return;
    }

    setCreating(true);
    try {
      await request<Pet>('/pets', {
        method: 'POST',
        token,
        body: {
          name: petName.trim(),
          breed: petBreed.trim() || undefined,
          birthday: petBirthday || undefined,
          gender: petGender || undefined,
          weight: petWeight ? Number(petWeight) : undefined,
        },
      });

      Alert.alert('创建成功', '已新增宠物并刷新列表');
      setPetName('');
      setPetBreed('');
      setPetBirthday('2024-01-01');
      setPetGender('female');
      setPetWeight('4.8');
      await loadPets();
    } catch (error: any) {
      Alert.alert('创建失败', error.message || '无法创建宠物');
    } finally {
      setCreating(false);
    }
  };

  const deletePet = async (petId: string) => {
    setDeletingPetId(petId);
    try {
      await request(`/pets/${petId}`, {
        method: 'DELETE',
        token,
      });
      Alert.alert('删除成功', '宠物已删除并刷新列表');
      await loadPets();
    } catch (error: any) {
      Alert.alert('删除失败', error.message || '无法删除宠物');
    } finally {
      setDeletingPetId('');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.title}>我的宠物</Text>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>新增宠物</Text>
        <TextInput style={styles.input} value={petName} onChangeText={setPetName} placeholder="昵称（必填）" />
        <TextInput style={styles.input} value={petBreed} onChangeText={setPetBreed} placeholder="品种" />
        <TextInput style={styles.input} value={petBirthday} onChangeText={setPetBirthday} placeholder="生日 YYYY-MM-DD" />
        <TextInput style={styles.input} value={petGender} onChangeText={setPetGender} placeholder="性别（male/female）" />
        <TextInput style={styles.input} value={petWeight} onChangeText={setPetWeight} placeholder="体重(kg)" keyboardType="decimal-pad" />
        <Pressable style={styles.button} onPress={createPet}>
          <Text style={styles.buttonText}>{creating ? '创建中...' : '创建宠物'}</Text>
        </Pressable>
      </View>
      <Pressable style={styles.button} onPress={loadPets}>
        <Text style={styles.buttonText}>{loading ? '加载中...' : '同步宠物列表'}</Text>
      </Pressable>
      {pets.length === 0 ? <Text>暂无宠物，请先通过后端创建宠物数据。</Text> : null}
      {pets.map((pet) => (
        <View key={pet.id} style={styles.card}>
          <Text>昵称：{pet.name}</Text>
          <Text>品种：{pet.breed || '未知'}</Text>
          <Text>体重：{pet.weight ?? '-'} kg</Text>
          <Pressable
            style={styles.dangerButton}
            onPress={() =>
              Alert.alert('确认删除', `确定删除宠物 ${pet.name} 吗？`, [
                { text: '取消', style: 'cancel' },
                { text: '删除', style: 'destructive', onPress: () => deletePet(pet.id) },
              ])
            }>
            <Text style={styles.buttonText}>
              {deletingPetId === pet.id ? '删除中...' : '删除宠物'}
            </Text>
          </Pressable>
        </View>
      ))}
    </ScrollView>
  );
}

function HealthScreen() {
  const timeline = [
    '2026-02-10 疫苗接种：三联',
    '2026-02-07 体重记录：4.8kg',
    '2026-02-02 驱虫记录：体外驱虫',
  ];

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.title}>健康时间轴</Text>
      {timeline.map((item) => (
        <View key={item} style={styles.card}>
          <Text>{item}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

function FeedingScreen() {
  const total = 320;
  const consumed = 210;
  const ratio = `${Math.round((consumed / total) * 100)}%`;

  const scanByCamera = async () => {
    const res = await launchCamera({ mediaType: 'photo' });
    if (res.didCancel) {
      return;
    }
    Alert.alert('已拍照', '后续可接条码/OCR识别流程');
  };

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.title}>喂养仪表盘</Text>
      <View style={styles.card}>
        <Text>今日目标：{total} kcal</Text>
        <Text>已摄入：{consumed} kcal</Text>
        <Text>完成率：{ratio}</Text>
      </View>
      <Pressable style={styles.button} onPress={scanByCamera}>
        <Text style={styles.buttonText}>相机扫码/拍照</Text>
      </Pressable>
    </ScrollView>
  );
}

function SymptomScreen() {
  const flow = useMemo(
    () => ({
      start: {
        question: '是否持续呕吐（24小时≥3次）？',
        yes: 'urgent',
        no: 'observe',
      },
    }),
    [],
  );
  const [node, setNode] = useState<'start' | 'urgent' | 'observe'>('start');

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>症状自查</Text>
      {node === 'start' && (
        <>
          <Text style={styles.question}>{flow.start.question}</Text>
          <View style={styles.row}>
            <Pressable style={styles.buttonHalf} onPress={() => setNode('urgent')}>
              <Text style={styles.buttonText}>是</Text>
            </Pressable>
            <Pressable style={styles.buttonHalf} onPress={() => setNode('observe')}>
              <Text style={styles.buttonText}>否</Text>
            </Pressable>
          </View>
        </>
      )}
      {node === 'urgent' && <Text style={styles.result}>高风险：建议立即就医</Text>}
      {node === 'observe' && <Text style={styles.result}>低风险：先观察，若恶化请就医</Text>}
    </View>
  );
}

function LogScreen() {
  const [water, setWater] = useState('500');

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.title}>生理日志与饮水打卡</Text>
      <View style={styles.card}>
        <Text>今日软便记录：1 次</Text>
        <Text>呕吐记录：0 次</Text>
      </View>
      <TextInput style={styles.input} value={water} onChangeText={setWater} placeholder="饮水毫升" />
      <Pressable style={styles.button} onPress={() => Alert.alert('打卡成功', `已记录 ${water}ml`) }>
        <Text style={styles.buttonText}>饮水打卡</Text>
      </Pressable>
    </ScrollView>
  );
}

function App() {
  const [email, setEmail] = useState('test@example.com');
  const [password, setPassword] = useState('123456');
  const [token, setToken] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const handleLogin = async () => {
    setLoggingIn(true);
    try {
      const data = await request<LoginResponse>('/auth/login', {
        method: 'POST',
        body: { email, password },
      });
      setToken(data.access_token);
      Alert.alert('登录成功', '已进入联调模式');
    } catch (error: any) {
      Alert.alert('登录失败', error.message || '请检查账号密码和后端地址');
    } finally {
      setLoggingIn(false);
    }
  };

  if (!token) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.screen}>
          <Text style={styles.title}>登录联调</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="邮箱"
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="密码"
            secureTextEntry
          />
          <Pressable style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>{loggingIn ? '登录中...' : '登录并进入 App'}</Text>
          </Pressable>
          <Text>当前基地址：10.0.2.2:3001（可在 src/config/api.ts 修改）</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <NavigationContainer>
        <Tab.Navigator screenOptions={{ headerShown: false }}>
          <Tab.Screen name="健康" component={HealthScreen} />
          <Tab.Screen name="喂养" component={FeedingScreen} />
          <Tab.Screen name="自查" component={SymptomScreen} />
          <Tab.Screen name="日志" component={LogScreen} />
          <Tab.Screen name="我的">
            {() => <ProfileScreen token={token} />}
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  screen: { flexGrow: 1, padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: '700' },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  card: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#f1f5f9',
    gap: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  dangerButton: {
    backgroundColor: '#dc2626',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonHalf: {
    flex: 1,
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '600' },
  row: { flexDirection: 'row', gap: 8 },
  question: { fontSize: 18, fontWeight: '500', marginTop: 16 },
  result: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default App;
