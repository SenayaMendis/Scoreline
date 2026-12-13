
import React from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useGetEventDetailsQuery } from './sportsApi';
import type { RootStackParamList } from '../../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'EventDetails'>;

export default function EventDetailsScreen({ route }: Props) {
    const { eventId } = route.params;

    const { data, isLoading, isError, refetch } =
        useGetEventDetailsQuery(eventId);

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#16C784" />
                <Text style={styles.text}>Loading match details...</Text>
            </View>
        );
    }

    if (isError) {
        return (
            <View style={styles.center}>
                <Text style={styles.title}>Unable to load details</Text>
                <Text style={styles.text}>Please try again.</Text>
                <Text style={styles.retry} onPress={refetch}>
                    Retry
                </Text>
            </View>
        );
    }

    const competition = data?.header?.competitions?.[0];
    const competitors = competition?.competitors ?? [];

    const home = competitors.find(
        (team) => team.homeAway === 'home',
    );

    const away = competitors.find(
        (team) => team.homeAway === 'away',
    );

    // ESPN may provide venue information in either location.
    const venue =
        data?.gameInfo?.venue?.fullName ??
        competition?.venue?.fullName ??
        'Venue information unavailable';

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.brand}>SCORELINE</Text>
                <Text style={styles.heading}>Match Details</Text>

                <View style={styles.matchCard}>
                    <Text style={styles.competition}>
                        ENGLISH PREMIER LEAGUE
                    </Text>

                    <View style={styles.teams}>
                        <View style={styles.team}>
                            <Text style={styles.teamName}>
                                {home?.team.displayName ?? 'Home team'}
                            </Text>
                            <Text style={styles.score}>
                                {home?.score ?? '-'}
                            </Text>
                        </View>

                        <Text style={styles.vs}>VS</Text>

                        <View style={styles.team}>
                            <Text style={styles.teamName}>
                                {away?.team.displayName ?? 'Away team'}
                            </Text>
                            <Text style={styles.score}>
                                {away?.score ?? '-'}
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={styles.infoCard}>
                    <Text style={styles.infoTitle}>Match Information</Text>

                    <Text style={styles.label}>Event ID</Text>
                    <Text style={styles.value}>{eventId}</Text>

                    <Text style={styles.label}>Venue</Text>
                    <Text style={styles.value}>{venue}</Text>
                </View>

                <Text style={styles.note}>
                    Match information is retrieved from ESPN.
                </Text>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#101827',
    },
    content: {
        padding: 20,
    },
    center: {
        flex: 1,
        backgroundColor: '#101827',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    brand: {
        color: '#16C784',
        fontSize: 13,
        fontWeight: 'bold',
        letterSpacing: 3,
        marginBottom: 14,
    },
    heading: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 24,
    },
    matchCard: {
        backgroundColor: '#1B2638',
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: '#29364A',
    },
    competition: {
        color: '#16C784',
        textAlign: 'center',
        fontSize: 11,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    teams: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 30,
    },
    team: {
        flex: 1,
        alignItems: 'center',
    },
    teamName: {
        color: '#FFFFFF',
        fontSize: 14,
        textAlign: 'center',
        fontWeight: '600',
    },
    score: {
        color: '#FFFFFF',
        fontSize: 32,
        fontWeight: 'bold',
        marginTop: 12,
    },
    vs: {
        color: '#8793A5',
        fontWeight: 'bold',
        marginHorizontal: 10,
    },
    infoCard: {
        backgroundColor: '#1B2638',
        borderRadius: 16,
        padding: 20,
        marginTop: 20,
    },
    infoTitle: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 18,
    },
    label: {
        color: '#8793A5',
        fontSize: 12,
        marginTop: 12,
    },
    value: {
        color: '#FFFFFF',
        fontSize: 14,
        marginTop: 5,
    },
    text: {
        color: '#AAB5C5',
        marginTop: 12,
    },
    title: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 'bold',
    },
    retry: {
        color: '#16C784',
        marginTop: 20,
        fontWeight: 'bold',
    },
    note: {
        color: '#8793A5',
        fontSize: 11,
        marginTop: 20,
        textAlign: 'center',
    },
});
