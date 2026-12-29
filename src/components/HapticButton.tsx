import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { HapticOption } from '../constants/hapticsData';

interface HapticButtonProps {
  option: HapticOption;
  isEnabled: boolean;
  onPress: (option: HapticOption) => void;
}

export const HapticButton: React.FC<HapticButtonProps> = ({
  option,
  isEnabled,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => onPress(option)}
      style={[
        styles.button,
        { borderLeftColor: isEnabled ? option.color : '#CBD5E1' },
        !isEnabled && styles.buttonDisabled,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${option.label}. ${option.description}`}
    >
      <View style={styles.textContainer} pointerEvents="none">
        <Text style={[styles.label, !isEnabled && styles.disabledText]}>
          {option.label}
        </Text>
        <Text style={styles.description}>{option.description}</Text>
      </View>

      <View
        pointerEvents="none"
        style={[
          styles.dot,
          { backgroundColor: isEnabled ? option.color : '#CBD5E1' },
        ]}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderLeftWidth: 5,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  buttonDisabled: {
    opacity: 0.65,
    backgroundColor: '#F8FAFC',
  },
  textContainer: {
    flex: 1,
    paddingRight: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
  },
  disabledText: {
    color: '#64748B',
  },
  description: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    flexShrink: 0,
  },
});
