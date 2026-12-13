
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useAppDispatch } from '../../app/hooks';
import { registerUser } from './authSlice';
import type { RootStackParamList } from '../../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
    const dispatch = useAppDispatch();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleRegister = async () => {
        if (
            !name.trim() ||
            !email.trim() ||
            !username.trim() ||
            !password.trim()
        ) {
            Alert.alert(
                'Missing information',
                'Please complete all fields.',
            );
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            Alert.alert(
                'Invalid email',
                'Please enter a valid email address.',
            );
            return;
        }

        if (password.length < 6) {
            Alert.alert(
                'Invalid password',
                'Password must contain at least 6 characters.',
            );
            return;
        }

        const nameParts = name.trim().split(/\s+/);

        setSubmitting(true);

        try {
            await dispatch(
                registerUser({
                    firstName: nameParts[0],
                    lastName: nameParts.slice(1).join(' ') || 'User',
                    email: email.trim().toLowerCase(),
                    username: username.trim(),
                    password,
                }),
            ).unwrap();

            Alert.alert(
                'Registration successful',
                'Your registration request was successful. Please use a supported DummyJSON demo account to sign in.',
                [
                    {
                        text: 'Continue',
                        onPress: () => navigation.navigate('Login'),
                    },
                ],
            );
        } catch (error) {
            Alert.alert(
                'Registration failed',
                typeof error === 'string'
                    ? error
                    : 'Unable to register. Please try again.',
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.logo}>SCORELINE</Text>

            <Text style={styles.heading}>Create Account</Text>

            <Text style={styles.subtitle}>
                Join the Scoreline community.
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Full name"
                placeholderTextColor="#9299A8"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
            />

            <TextInput
                style={styles.input}
                placeholder="Email address"
                placeholderTextColor="#9299A8"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
            />

            <TextInput
                style={styles.input}
                placeholder="Username"
                placeholderTextColor="#9299A8"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
            />

            <TextInput
                style={styles.input}
                placeholder="Password (minimum 6 characters)"
                placeholderTextColor="#9299A8"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <TouchableOpacity
                style={[
                    styles.button,
                    submitting && styles.disabledButton,
                ]}
                onPress={handleRegister}
                disabled={submitting}
            >
                <Text style={styles.buttonText}>
                    {submitting ? 'Registering...' : 'Create Account'}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.link}
                onPress={() => navigation.navigate('Login')}
            >
                <Text style={styles.linkText}>
                    Already have an account? Sign In
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 26,
        backgroundColor: '#101827',
    },
    logo: {
        color: '#42B883',
        fontSize: 18,
        fontWeight: '900',
        letterSpacing: 3,
        marginBottom: 35,
    },
    heading: {
        color: '#FFFFFF',
        fontSize: 30,
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#AAB3C2',
        marginTop: 8,
        marginBottom: 30,
    },
    input: {
        backgroundColor: '#1D293B',
        borderRadius: 10,
        padding: 15,
        color: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#344155',
        marginBottom: 18,
    },
    button: {
        backgroundColor: '#16A36A',
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 8,
    },
    disabledButton: {
        opacity: 0.6,
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
    link: {
        alignItems: 'center',
        marginTop: 25,
    },
    linkText: {
        color: '#42B883',
    },
});
