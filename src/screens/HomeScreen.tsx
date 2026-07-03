import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import RedacaoScreen from './RedacaoScreen';
import ObsScreen from './ObsScreen';

type HomeTabParamList = {
  Inicio: undefined;
  Redacao: undefined;
  Obs: undefined;
};

const Tab = createBottomTabNavigator<HomeTabParamList>();
type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ route }: Props) {
  const { name } = route.params;


  function InicioTab() {
    return (
      <View style={styles.tabContent}>
        <Text style={styles.text}>Conteúdo Principal da Home</Text>
      </View>
    );
  }
//dica para a prova que foi requerida pelo exercicio e inserção do nome na tela
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}> {name}</Text>
      </View>
    <View style={styles.container}>
      <Text style={styles.text}>Dicas para você: Durma bem antes da prova, coma algo leve que te dê energia e revise as matérias</Text>
    </View>
      <Tab.Navigator
        screenOptions={{
          headerShown: false, 
          tabBarLabelStyle: { fontSize: 14, fontWeight: 'bold', marginBottom: 12 },
          tabBarIconStyle: { display: 'none' }, 
          tabBarActiveTintColor: '#6200ee',
          tabBarInactiveTintColor: '#666',
        }}
      >
        <Tab.Screen name="Inicio" component={InicioTab} options={{ title: 'Home' }} />
        <Tab.Screen name="Redacao" component={RedacaoScreen} options={{ title: 'Redação' }} />
        <Tab.Screen name="Obs" component={ObsScreen} options={{ title: 'OBS' }} />
      </Tab.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#6200ee',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  tabContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  text: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333',
  },
});