import * as Haptics from 'expo-haptics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { HapticType } from '../constants/hapticsData';

const STORAGE_KEY = '@haptics_enabled_preference';

export const isHapticsSupported = (): boolean => {
  return Platform.OS === 'ios' || Platform.OS === 'android';
};

export const getHapticsEnabled = async (): Promise<boolean> => {
  try {
    const savedValue = await AsyncStorage.getItem(STORAGE_KEY);
    return savedValue === null ? true : savedValue === 'true';
  } catch (error) {
    console.warn('Failed to load haptics preference:', error);
    return true;
  }
};

export const setHapticsEnabled = async (enabled: boolean): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, String(enabled));
  } catch (error) {
    console.warn('Failed to save haptics preference:', error);
  }
};

export const triggerHaptic = async (
  type: HapticType,
  isEnabled: boolean
): Promise<void> => {
  if (!isEnabled || !isHapticsSupported()) return;

  try {
    switch (type) {
      case 'light':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        break;
      case 'medium':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        break;
      case 'heavy':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        break;
      case 'soft':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft);
        break;
      case 'rigid':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid);
        break;
      case 'success':
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        break;
      case 'warning':
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        break;
      case 'error':
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        break;
      case 'selection':
        await Haptics.selectionAsync();
        break;
      default:
        break;
    }
  } catch (error) {
    console.warn(`Haptic feedback (${type}) failed:`, error);
  }
};
