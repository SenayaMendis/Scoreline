
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
    createBottomTabNavigator,
    type BottomTabNavigationOptions,
} from '@react-navigation/bottom-tabs';
import Feather from '@react-native-vector-icons/feather';

import { useAppSelector } from '../app/hooks';
import LoginScreen from '../features/auth/LoginScreen';
import RegisterScreen from '../features/auth/RegisterScreen';
import HomeScreen from '../features/sports/HomeScreen';
import EventDetailsScreen from '../features/sports/EventDetailsScreen';
import FavouritesScreen from '../features/favourites/FavouritesScreen';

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

type TabIconProps = {
    focused: boolean;
    color: string;
    size: number;
};

function HomeTabIcon({ color, size }: TabIconProps) {
    return <Feather name="home" size={size} color={color} />;
}

function FavouritesTabIcon({ color, size }: TabIconProps) {
    return <Feather name="heart" size={size} color={color} />;
}

const tabScreenOptions: BottomTabNavigationOptions = {
    headerShown: false,
    tabBarStyle: {
        backgroundColor: '#1B2638',
        borderTopColor: '#29364A',
        height: 65,
        paddingBottom: 8,
        paddingTop: 8,
    },
    tabBarActiveTintColor: '#16C784',
    tabBarInactiveTintColor: '#8793A5',
    tabBarLabelStyle: {
        fontSize: 11,
        fontWeight: '600',
    },
};

const homeScreenOptions = {
    tabBarIcon: HomeTabIcon,
};

const favouritesScreenOptions = {
    tabBarIcon: FavouritesTabIcon,
};

function MainTabs() {
    return (
        <Tab.Navigator screenOptions={tabScreenOptions}>
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={homeScreenOptions}
            />
            <Tab.Screen
                name="Favourites"
                component={FavouritesScreen}
                options={favouritesScreenOptions}
            />
        </Tab.Navigator>
    );
}

export default function RootNavigator() {
    const token = useAppSelector((state) => state.auth.token);

    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: '#1B2638' },
                headerTintColor: '#FFFFFF',
                headerTitleStyle: { fontWeight: 'bold' },
                contentStyle: { backgroundColor: '#101827' },
            }}
        >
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
                        options={{ title: 'Match Details' }}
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
                        options={{
                            title: 'Create Account',
                            headerBackTitle: 'Back',
                        }}
                    />
                </>
            )}
        </Stack.Navigator>
    );
}
