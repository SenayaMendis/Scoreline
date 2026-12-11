
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { loginUser } from './authSlice';
import type { RootStackParamList } from '../../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
    const dispatch = useAppDispatch();
    const { loading, error } = useAppSelector((state) => state.auth);

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        if (!username.trim() || !password.trim()) {
            return;
        }

        dispatch(
            loginUser({
                username: username.trim(),
                password,
            }),
        );
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.logo}>SCORELINE</Text>
                <Text style={styles.heading}>Welcome Back</Text>
                <Text style={styles.subtitle}>
                    Sign in to discover the latest sports events.
                </Text>

                <Text style={styles.label}>Username</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your username"
                    placeholderTextColor="#9299A8"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                />

                <Text style={styles.label}>Password</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your password"
                    placeholderTextColor="#9299A8"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                {error ? <Text style={styles.error}>{error}</Text> : null}

                <TouchableOpacity
                    style={styles.loginButton}
                    onPress={handleLogin}
                    disabled={loading || !username.trim() || !password.trim()}
                >
                    {loading ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text style={styles.buttonText}>Sign In</Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => navigation.navigate('Register')}
                    style={styles.registerLink}
                >
                    <Text style={styles.registerText}>
                        Don't have an account?{' '}
                        <Text style={styles.registerHighlight}>Register</Text>
                    </Text>
                </TouchableOpacity>

                <View style={styles.demoBox}>
                    <Text style={styles.demoTitle}>Demo Login Account</Text>
                    <Text style={styles.demoText}>Username: emilys</Text>
                    <Text style={styles.demoText}>Password: emilyspass</Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#101827',
    },
    content: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 26,
    },
    logo: {
        color: '#42B883',
        fontSize: 18,
        fontWeight: '900',
        letterSpacing: 3,
        marginBottom: 45,
    },
    heading: {
        color: '#FFFFFF',
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {
        color: '#AAB3C2',
        fontSize: 15,
        marginBottom: 35,
        lineHeight: 23,
    },
    label: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 9,
    },
    input: {
        backgroundColor: '#1D293B',
        borderRadius: 10,
        padding: 15,
        color: '#FFFFFF',
        fontSize: 15,
        marginBottom: 22,
        borderWidth: 1,
        borderColor: '#344155',
    },
    loginButton: {
        backgroundColor: '#16A36A',
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 8,
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    error: {
        color: '#FF7777',
        marginBottom: 12,
    },
    registerLink: {
        alignItems: 'center',
        marginTop: 24,
    },
    registerText: {
        color: '#AAB3C2',
    },
    registerHighlight: {
        color: '#42B883',
        fontWeight: 'bold',
    },
    demoBox: {
        marginTop: 35,
        padding: 16,
        borderRadius: 10,
        backgroundColor: '#1D293B',
    },
    demoTitle: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        marginBottom: 8,
    },
    demoText: {
        color: '#AAB3C2',
        marginTop: 4,
    },
});
