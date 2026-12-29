import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { HapticDemoScreen } from './src/screens/HapticDemoScreen';

export default function App() {
  return (
    <>
      <StatusBar style="dark" />
      <HapticDemoScreen />
    </>
  );
}
