import 'react-native-gesture-handler';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { GlobalCallDetection } from './src/components/GlobalCallDetection';

export default function App() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <AppNavigator />
                <GlobalCallDetection />
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}
