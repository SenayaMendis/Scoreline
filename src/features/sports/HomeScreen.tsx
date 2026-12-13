
import React, { useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useGetEventsQuery } from './sportsApi';
import MatchCard from './components/MatchCard';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import {
    addFavourite,
    removeFavourite,
} from '../favourites/favouritesSlice';
import { logoutUser } from '../auth/authSlice';
import type { RootStackParamList } from '../../navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const PAGE_SIZE = 10;

export default function HomeScreen() {
    const navigation = useNavigation<NavigationProp>();
    const dispatch = useAppDispatch();

    const {
        data = [],
        isLoading,
        isFetching,
        isError,
        refetch,
    } = useGetEventsQuery();

    const favourites = useAppSelector(
        (state) => state.favourites.items,
    );

    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const [loggingOut, setLoggingOut] = useState(false);

    const events = useMemo(
        () =>
            Array.from(
                new Map(data.map((event) => [event.id, event])).values(),
            ),
        [data],
    );

    const visibleEvents = events.slice(0, visibleCount);

    const loadMore = () => {
        if (visibleCount < events.length && !isFetching) {
            setVisibleCount((current) =>
                Math.min(current + PAGE_SIZE, events.length),
            );
        }
    };

    const refresh = () => {
        setVisibleCount(PAGE_SIZE);
        refetch();
    };

    const toggleFavourite = (event: (typeof events)[number]) => {
        const exists = favourites.some(
            (item) => item.id === event.id,
        );

        dispatch(
            exists
                ? removeFavourite(event.id)
                : addFavourite(event),
        );
    };

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to log out?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: async () => {
                        setLoggingOut(true);

                        try {
                            await dispatch(logoutUser()).unwrap();
                        } catch (error) {
                            Alert.alert(
                                'Logout failed',
                                typeof error === 'string'
                                    ? error
                                    : 'Unable to log out. Please try again.',
                            );
                        } finally {
                            setLoggingOut(false);
                        }
                    },
                },
            ],
        );
    };

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#16C784" />
                <Text style={styles.message}>Loading matches...</Text>
            </View>
        );
    }

    if (isError) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorTitle}>
                    Couldn't load matches
                </Text>

                <Text style={styles.message}>
                    Please check your connection and try again.
                </Text>

                <TouchableOpacity
                    style={styles.retryButton}
                    onPress={refetch}
                    accessibilityRole="button"
                >
                    <Text style={styles.retryText}>Try Again</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={visibleEvents}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                onEndReached={loadMore}
                onEndReachedThreshold={0.5}
                refreshing={isFetching}
                onRefresh={refresh}
                ListHeaderComponent={
                    <View style={styles.header}>
                        <View style={styles.topRow}>
                            <Text style={styles.brand}>SCORELINE</Text>

                            <TouchableOpacity
                                style={[
                                    styles.logoutButton,
                                    loggingOut && styles.disabledButton,
                                ]}
                                onPress={handleLogout}
                                disabled={loggingOut}
                                accessibilityRole="button"
                                accessibilityLabel="Logout"
                            >
                                {loggingOut ? (
                                    <ActivityIndicator color="#FFFFFF" />
                                ) : (
                                    <Text style={styles.logoutText}>
                                        Logout
                                    </Text>
                                )}
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.heading}>
                            Discover Matches
                        </Text>

                        <Text style={styles.subtitle}>
                            Follow the action. Keep up with every match.
                        </Text>

                        <Text style={styles.sectionTitle}>
                            Premier League
                        </Text>
                    </View>
                }
                renderItem={({ item }) => (
                    <MatchCard
                        event={item}
                        isFavourite={favourites.some(
                            (favourite) => favourite.id === item.id,
                        )}
                        onPress={() =>
                            navigation.navigate('EventDetails', {
                                eventId: item.id,
                            })
                        }
                        onToggleFavourite={() => toggleFavourite(item)}
                    />
                )}
                ListEmptyComponent={
                    <Text style={styles.message}>
                        No matches are currently available.
                    </Text>
                }
                ListFooterComponent={
                    <View style={styles.footer}>
                        {visibleCount < events.length ? (
                            <ActivityIndicator color="#16C784" />
                        ) : events.length > 0 ? (
                            <Text style={styles.endText}>
                                You're all caught up.
                            </Text>
                        ) : null}
                    </View>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#101827',
    },
    list: {
        padding: 18,
        paddingBottom: 30,
    },
    header: {
        marginBottom: 22,
    },
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    brand: {
        color: '#16C784',
        fontSize: 13,
        fontWeight: 'bold',
        letterSpacing: 3,
    },
    logoutButton: {
        backgroundColor: '#29364A',
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderRadius: 8,
        minWidth: 76,
        alignItems: 'center',
    },
    logoutText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: 'bold',
    },
    disabledButton: {
        opacity: 0.6,
    },
    heading: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#AAB5C5',
        fontSize: 13,
        marginTop: 8,
    },
    sectionTitle: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 28,
    },
    center: {
        flex: 1,
        backgroundColor: '#101827',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    message: {
        color: '#AAB5C5',
        textAlign: 'center',
        marginTop: 12,
    },
    errorTitle: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 'bold',
    },
    retryButton: {
        backgroundColor: '#16C784',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 10,
        marginTop: 20,
    },
    retryText: {
        color: '#101827',
        fontWeight: 'bold',
    },
    footer: {
        padding: 20,
        alignItems: 'center',
    },
    endText: {
        color: '#8793A5',
        fontSize: 12,
    },
});
