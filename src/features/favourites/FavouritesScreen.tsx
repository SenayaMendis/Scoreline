
import React from 'react';
import {
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import MatchCard from '../sports/components/MatchCard';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { removeFavourite } from './favouritesSlice';
import type { RootStackParamList } from '../../navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function FavouritesScreen() {
    const navigation = useNavigation<NavigationProp>();
    const dispatch = useAppDispatch();

    const favourites = useAppSelector(
        (state) => state.favourites.items,
    );

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={favourites}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                ListHeaderComponent={
                    <View style={styles.header}>
                        <Text style={styles.brand}>SCORELINE</Text>
                        <Text style={styles.heading}>Your Favourites</Text>
                        <Text style={styles.subtitle}>
                            Matches you've saved for later.
                        </Text>
                    </View>
                }
                renderItem={({ item }) => (
                    <MatchCard
                        event={item}
                        isFavourite
                        onPress={() =>
                            navigation.navigate('EventDetails', {
                                eventId: item.id,
                            })
                        }
                        onToggleFavourite={() =>
                            dispatch(removeFavourite(item.id))
                        }
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={styles.emptyIcon}>♡</Text>
                        <Text style={styles.emptyTitle}>No favourites yet</Text>
                        <Text style={styles.subtitle}>
                            Save matches from Home to find them here.
                        </Text>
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
        flexGrow: 1,
    },
    header: {
        marginBottom: 24,
    },
    brand: {
        color: '#16C784',
        fontSize: 13,
        fontWeight: 'bold',
        letterSpacing: 3,
        marginBottom: 16,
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
        textAlign: 'center',
    },
    empty: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 30,
        marginTop: 60,
    },
    emptyIcon: {
        color: '#16C784',
        fontSize: 56,
    },
    emptyTitle: {
        color: '#FFFFFF',
        fontSize: 19,
        fontWeight: 'bold',
        marginTop: 12,
    },
});
