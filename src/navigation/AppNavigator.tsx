import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';

import HomeScreen from '../screens/HomeScreen';
import CallLogScreen from '../screens/CallLogScreen';
import ContactsScreen from '../screens/ContactsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import HelpScreen from '../screens/HelpScreen';
import LiveCallScreen from '../screens/LiveCallScreen';
import OverlayScreen from '../screens/OverlayScreen';
import { CallDetectionScreen } from '../screens/CallDetectionScreen';

export type RootStackParamList = {
  Home: undefined;
  CallLog: undefined;
  Contacts: undefined;
  Settings: undefined;
  Help: undefined;
  LiveCall: undefined;
  Overlay: undefined;
  CallDetection: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="CallLog" component={CallLogScreen} />
        <Stack.Screen name="Contacts" component={ContactsScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Help" component={HelpScreen} />
        <Stack.Screen name="LiveCall" component={LiveCallScreen} />
        <Stack.Screen name="CallDetection" component={CallDetectionScreen} />
        <Stack.Screen
          name="Overlay"
          component={OverlayScreen}
          options={{
            presentation: 'modal',
            ...TransitionPresets.ModalPresentationIOS,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
