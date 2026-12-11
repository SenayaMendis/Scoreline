
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppSelector } from '../app/hooks';
import { NavigationContainer } from '@react-navigation/native';
import {
    createNativeStackNavigator,
} from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import LoginScreen from '../features/auth/LoginScreen';
import RegisterScreen from '../features/auth/RegisterScreen';

export type RootStackParamList = {
    Login: undefined;
    Register: undefined;
    MainTabs: undefined;
    EventDetails: { eventId: string };
};

export type TabParamList = {
    Home: undefined;
    Favourites: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function HomeScreen() {
    return (
        <View style={styles.screen}>
            <Text style={styles.title}>Sports Home</Text>
        </View>
    );
}

function FavouritesScreen() {
    return (
        <View style={styles.screen}>
            <Text style={styles.title}>Favourites</Text>
        </View>
    );
}

function EventDetailsScreen() {
    return (
        <View style={styles.screen}>
            <Text style={styles.title}>Event Details</Text>
        </View>
    );
}

function MainTabs() {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Favourites" component={FavouritesScreen} />
        </Tab.Navigator>
    );
}

export default function RootNavigator() {
    const token = useAppSelector((state) => state.auth.token);

    return (
        <NavigationContainer>
            <Stack.Navigator>
                {token ? (
                    <>
                        <Stack.Screen
                            name="MainTabs"
                            component={MainTabs}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="EventDetails"
                            component={EventDetailsScreen}
                            options={{ title: 'Event Details' }}
                        />
                    </>
                ) : (
                    <>
                        <Stack.Screen
                            name="Login"
                            component={LoginScreen}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="Register"
                            component={RegisterScreen}
                            options={{ title: 'Create Account' }}
                        />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
});
