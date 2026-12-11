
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
import type { RootStackParamList } from '../../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleRegister = () => {
        if (!name.trim() || !email.trim() || !password.trim()) {
            Alert.alert('Missing information', 'Please complete all fields.');
            return;
        }

        if (!email.includes('@') || password.length < 6) {
            Alert.alert(
                'Invalid information',
                'Enter a valid email and a password with at least 6 characters.',
            );
            return;
        }

        Alert.alert(
            'Registration demo',
            'Registration is simulated for this assignment. Please use the demo login credentials on the sign-in screen.',
            [{ text: 'Continue', onPress: () => navigation.navigate('Login') }],
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.logo}>SCORELINE</Text>
            <Text style={styles.heading}>Create Account</Text>
            <Text style={styles.subtitle}>Join the Scoreline community.</Text>

            <TextInput
                style={styles.input}
                placeholder="Full name"
                placeholderTextColor="#9299A8"
                value={name}
                onChangeText={setName}
            />

            <TextInput
                style={styles.input}
                placeholder="Email address"
                placeholderTextColor="#9299A8"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <TextInput
                style={styles.input}
                placeholder="Password (minimum 6 characters)"
                placeholderTextColor="#9299A8"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <TouchableOpacity style={styles.button} onPress={handleRegister}>
                <Text style={styles.buttonText}>Create Account</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.link}
                onPress={() => navigation.navigate('Login')}
            >
                <Text style={styles.linkText}>Already have an account? Sign In</Text>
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
