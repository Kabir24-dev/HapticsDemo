export type HapticType =
  | 'light'
  | 'medium'
  | 'heavy'
  | 'soft'
  | 'rigid'
  | 'success'
  | 'warning'
  | 'error'
  | 'selection';

export type HapticCategory = 'Impact' | 'Notification' | 'Selection';

export interface HapticOption {
  id: HapticType;
  label: string;
  description: string;
  category: HapticCategory;
  color: string;
}

export const HAPTIC_OPTIONS: HapticOption[] = [
  // Impact Feedback
  { id: 'light', label: 'Light Impact', description: 'Light vibration', category: 'Impact', color: '#3B82F6' },
  { id: 'medium', label: 'Medium Impact', description: 'Medium vibration', category: 'Impact', color: '#2563EB' },
  { id: 'heavy', label: 'Heavy Impact', description: 'Strong vibration', category: 'Impact', color: '#1D4ED8' },
  { id: 'soft', label: 'Soft Impact', description: 'Soft feedback', category: 'Impact', color: '#6366F1' },
  { id: 'rigid', label: 'Rigid Impact', description: 'Sharp feedback', category: 'Impact', color: '#4F46E5' },

  // Notification Feedback
  { id: 'success', label: 'Success', description: 'Success notification', category: 'Notification', color: '#10B981' },
  { id: 'warning', label: 'Warning', description: 'Warning notification', category: 'Notification', color: '#F59E0B' },
  { id: 'error', label: 'Error', description: 'Error notification', category: 'Notification', color: '#EF4444' },

  // Selection Feedback
  { id: 'selection', label: 'Selection', description: 'Selection feedback', category: 'Selection', color: '#8B5CF6' },
];

export const HAPTIC_CATEGORIES: HapticCategory[] = ['Impact', 'Notification', 'Selection'];
