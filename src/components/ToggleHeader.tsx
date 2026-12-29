import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

interface ToggleHeaderProps {
  isEnabled: boolean;
  onToggle: (value: boolean) => void;
  isSupported: boolean;
}

export const ToggleHeader: React.FC<ToggleHeaderProps> = ({
  isEnabled,
  onToggle,
  isSupported,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.title}>Haptic Feedback Demo</Text>
        <Text style={styles.subtitle}>
          Tap any button below to test device vibration
        </Text>
      </View>

      {!isSupported && (
        <View style={styles.warningBanner}>
          <Text style={styles.warningText}>
            Haptics are not supported on this platform. Test on a physical iOS
            or Android device.
          </Text>
        </View>
      )}

      <View style={styles.toggleCard}>
        <View style={styles.textContainer}>
          <Text style={styles.toggleLabel}>Haptic Feedback</Text>
          <Text
            style={[
              styles.statusText,
              isEnabled ? styles.statusEnabled : styles.statusDisabled,
            ]}
          >
            {isEnabled ? 'Enabled (Active)' : 'Disabled (Muted)'}
          </Text>
        </View>

        <Switch
          value={isEnabled}
          onValueChange={onToggle}
          trackColor={{ false: '#CBD5E1', true: '#2563EB' }}
          thumbColor="#FFFFFF"
          ios_backgroundColor="#CBD5E1"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  topRow: {
    marginBottom: 14,
    gap: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
  },
  warningBanner: {
    backgroundColor: '#FEF3C7',
    borderColor: '#F59E0B',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },
  warningText: {
    color: '#92400E',
    fontSize: 13,
    lineHeight: 18,
  },
  toggleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 2,
  },
  textContainer: {
    flex: 1,
    paddingRight: 16,
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  statusText: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 2,
  },
  statusEnabled: {
    color: '#10B981',
  },
  statusDisabled: {
    color: '#94A3B8',
  },
});
