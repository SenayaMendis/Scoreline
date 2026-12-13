
import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import type { SportsEvent } from '../sportsApi';

interface MatchCardProps {
    event: SportsEvent;
    isFavourite: boolean;
    onPress: () => void;
    onToggleFavourite: () => void;
}

export default function MatchCard({
                                      event,
                                      isFavourite,
                                      onPress,
                                      onToggleFavourite,
                                  }: MatchCardProps) {
    const matchDate = new Date(event.date);

    return (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.85}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={`View ${event.name} match details`}
        >
            <View style={styles.topRow}>
                <Text style={styles.competition}>ENGLISH PREMIER LEAGUE</Text>

                <TouchableOpacity
                    onPress={onToggleFavourite}
                    style={styles.favouriteButton}
                    accessibilityRole="button"
                    accessibilityLabel={
                        isFavourite ? 'Remove favourite' : 'Add favourite'
                    }
                >
                    <Text style={styles.heart}>
                        {isFavourite ? '♥' : '♡'}
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.teams}>
                <View style={styles.team}>
                    <Text style={styles.teamName}>{event.homeTeam}</Text>
                    <Text style={styles.score}>{event.homeScore}</Text>
                </View>

                <Text style={styles.vs}>VS</Text>

                <View style={styles.team}>
                    <Text style={styles.teamName}>{event.awayTeam}</Text>
                    <Text style={styles.score}>{event.awayScore}</Text>
                </View>
            </View>

            <View style={styles.bottomRow}>
                <Text style={styles.date}>
                    {matchDate.toLocaleDateString()} ·{' '}
                    {matchDate.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                    })}
                </Text>

                <Text style={styles.status}>{event.status}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#1B2638',
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: '#29364A',
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    competition: {
        color: '#16C784',
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    favouriteButton: {
        padding: 6,
        minWidth: 40,
        minHeight: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    heart: {
        color: '#FF6B81',
        fontSize: 26,
    },
    teams: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginVertical: 20,
    },
    team: {
        flex: 1,
        alignItems: 'center',
    },
    teamName: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'center',
    },
    score: {
        color: '#FFFFFF',
        fontSize: 25,
        fontWeight: 'bold',
        marginTop: 8,
    },
    vs: {
        color: '#8793A5',
        fontSize: 12,
        fontWeight: 'bold',
        marginHorizontal: 12,
    },
    bottomRow: {
        borderTopWidth: 1,
        borderTopColor: '#344156',
        paddingTop: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 6,
    },
    date: {
        color: '#AAB5C5',
        fontSize: 11,
    },
    status: {
        color: '#16C784',
        fontSize: 11,
        fontWeight: '600',
    },
});
