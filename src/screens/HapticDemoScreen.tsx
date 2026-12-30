import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  HAPTIC_CATEGORIES,
  HAPTIC_OPTIONS,
  HapticOption,
} from '../constants/hapticsData';
import {
  getHapticsEnabled,
  setHapticsEnabled,
  triggerHaptic,
  isHapticsSupported,
} from '../utils/hapticService';
import { ToggleHeader } from '../components/ToggleHeader';
import { HapticButton } from '../components/HapticButton';

export const HapticDemoScreen: React.FC = () => {
  const [hapticsEnabled, setHapticsEnabledState] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [lastTriggered, setLastTriggered] = useState<string | null>(null);

  const supported = isHapticsSupported();

  useEffect(() => {
    const loadPreference = async () => {
      const savedValue = await getHapticsEnabled();
      setHapticsEnabledState(savedValue);
      setIsLoading(false);
    };

    void loadPreference();
  }, []);

  const handleToggle = useCallback((value: boolean) => {
    setHapticsEnabledState(value);
    void setHapticsEnabled(value);

    if (value) {
      void triggerHaptic('selection', true);
    }
  }, []);

  const handleHapticPress = useCallback(
    (option: HapticOption) => {
      if (hapticsEnabled) {
        void triggerHaptic(option.id, true);
        setLastTriggered(`${option.label} (${option.description})`);
      } else {
        setLastTriggered('Haptics disabled — toggle ON to feel feedback');
      }
    },
    [hapticsEnabled]
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer} edges={['top', 'bottom']}>
        <ActivityIndicator size="large" color="#2563EB" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'left', 'right', 'bottom']}
    >
      {/* Outside ScrollView so iOS never steals taps from the switch */}
      <View style={styles.headerContainer}>
        <ToggleHeader
          isEnabled={hapticsEnabled}
          onToggle={handleToggle}
          isSupported={supported}
        />

        {lastTriggered && (
          <View style={styles.feedbackBanner}>
            <Text style={styles.feedbackBannerText}>
              Last action:{' '}
              <Text style={styles.feedbackBold}>{lastTriggered}</Text>
            </Text>
          </View>
        )}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {HAPTIC_CATEGORIES.map((category) => {
          const categoryItems = HAPTIC_OPTIONS.filter(
            (item) => item.category === category
          );

          return (
            <View key={category} style={styles.section}>
              <Text style={styles.sectionTitle}>{category} Feedback</Text>
              {categoryItems.map((option) => (
                <HapticButton
                  key={option.id}
                  option={option}
                  isEnabled={hapticsEnabled}
                  onPress={handleHapticPress}
                />
              ))}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
  },
  headerContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 40,
  },
  feedbackBanner: {
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16,
  },
  feedbackBannerText: {
    fontSize: 13,
    color: '#1E40AF',
  },
  feedbackBold: {
    fontWeight: '600',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 10,
    marginLeft: 2,
  },
});
