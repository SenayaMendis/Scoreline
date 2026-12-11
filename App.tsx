
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    View,
    StyleSheet,
} from 'react-native';
import { Provider } from 'react-redux';
import { useAppDispatch } from './src/app/hooks';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Keychain from 'react-native-keychain';

import { store } from './src/app/store';
import RootNavigator from './src/navigation/RootNavigator';
import { setSession, TOKEN_SERVICE } from './src/features/auth/authSlice';

function AppContent() {
    const dispatch = useAppDispatch();
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const restoreSession = async () => {
            try {
                const credentials = await Keychain.getGenericPassword({
                    service: TOKEN_SERVICE,
                });

                if (credentials) {
                    dispatch(setSession(credentials.password));
                }
            } catch (error) {
                console.warn('Could not restore login session:', error);
            } finally {
                setReady(true);
            }
        };

        restoreSession();
    }, [dispatch]);

    if (!ready) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator size="large" color="#16A36A" />
            </View>
        );
    }

    return <RootNavigator />;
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
