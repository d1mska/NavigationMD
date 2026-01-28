import { View, Text } from 'react-native';
import React from 'react';
import { Appbar } from 'react-native-paper';
import { useNavigation, NavigationProp, useRoute } from '@react-navigation/native';
import { StackHeaderProps } from '../App';

interface MainAppbarProps {
    title: string
}

const MainAppBar: React.FC<MainAppbarProps> = ({ title }) => {
const navigation = useNavigation<NavigationProp<StackHeaderProps>>();
const route = useRoute()

  return (
    <Appbar.Header mode="center-aligned" elevated={true}>
      <Appbar.Content title={title}/>
      {route.name ==='SecondScreen' &&(
      <Appbar.Action icon="arrow-left" onPress={() => navigation.navigate('HomeScreen')} />
      )}
      {route.name ==='HomeScreen'&&(
      <Appbar.Action icon="arrow-right" onPress={() => navigation.navigate('SecondScreen')} />

      )}
      
    </Appbar.Header>
  )
}

export default MainAppBar