
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    View,
    StyleSheet,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Keychain from 'react-native-keychain';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { store } from './src/app/store';
import { useAppDispatch, useAppSelector } from './src/app/hooks';
import RootNavigator from './src/navigation/RootNavigator';
import {
    setSession,
    TOKEN_SERVICE,
} from './src/features/auth/authSlice';
import { loadFavourites } from './src/features/favourites/favouritesSlice';

const FAVOURITES_STORAGE_KEY = 'scoreline_favourites';

function AppContent() {
    const dispatch = useAppDispatch();
    const favourites = useAppSelector(
        (state) => state.favourites.items,
    );

    const [ready, setReady] = useState(false);

    useEffect(() => {
        const restoreAppData = async () => {
            try {
                const [credentials] = await Promise.all([
                    Keychain.getGenericPassword({
                        service: TOKEN_SERVICE,
                    }),
                    dispatch(loadFavourites()).unwrap(),
                ]);

                if (credentials) {
                    dispatch(setSession(credentials.password));
                }
            } catch {
                console.warn('Could not restore app data.');
            } finally {
                setReady(true);
            }
        };

        restoreAppData();
    }, [dispatch]);

    useEffect(() => {
        if (!ready) {
            return;
        }

        AsyncStorage.setItem(
            FAVOURITES_STORAGE_KEY,
            JSON.stringify(favourites),
        ).catch(() => {
            console.warn('Could not save favourites.');
        });
    }, [favourites, ready]);

    if (!ready) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator size="large" color="#16A36A" />
            </View>
        );
    }

    return (
        <NavigationContainer>
            <RootNavigator />
        </NavigationContainer>
    );
}

function App() {
    return (
        <Provider store={store}>
            <SafeAreaProvider>
                <AppContent />
            </SafeAreaProvider>
        </Provider>
    );
}

const styles = StyleSheet.create({
    loading: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#101827',
    },
});

export default App;
