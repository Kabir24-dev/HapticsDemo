import React, { useEffect, useState } from 'react';
import {
    ScrollView,
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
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

    // Load saved user preference on mount
    useEffect(() => {
        const loadPreference = async () => {
            const savedPreference = await getHapticsEnabled();
            setHapticsEnabledState(savedPreference);
            setIsLoading(false);
        };

        loadPreference();
    }, []);

    // Handle toggle switch change
    const handleToggle = (newValue: boolean) => {
        setHapticsEnabledState(newValue);
        void setHapticsEnabled(newValue);

        if (newValue) {
            void triggerHaptic('selection', true);
        }
    };

    // Handle individual button press (non-blocking for instant iOS response)
    const handleHapticPress = (option: HapticOption) => {
        if (hapticsEnabled) {
            void triggerHaptic(option.id, true);
            setLastTriggered(`${option.label} (${option.description})`);
        } else {
            setLastTriggered('Haptics disabled — toggle ON to feel feedback');
        }
    };

    if (isLoading) {
        return (
            <SafeAreaView style={styles.loadingContainer} edges={['top', 'bottom']}>
                <ActivityIndicator size="large" color="#2563EB" />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >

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
    scrollContent: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 40,
    },
    feedbackBanner: {
        backgroundColor: '#EFF6FF',
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 14,
        marginBottom: 18,
        borderWidth: 1,
        borderColor: '#BFDBFE',
    },
    feedbackBannerText: {
        fontSize: 13,
        color: '#1E3A8A',
    },
    feedbackBold: {
        fontWeight: '600',
    },
    section: {
        marginBottom: 18,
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
