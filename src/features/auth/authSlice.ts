
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as Keychain from 'react-native-keychain';

export const TOKEN_SERVICE = 'scoreline-auth';

export interface AuthUser {
    id: number;
    username: string;
    firstName: string;
    lastName: string;
}

interface AuthState {
    token: string | null;
    user: AuthUser | null;
    loading: boolean;
    error: string | null;
}

const initialState: AuthState = {
    token: null,
    user: null,
    loading: false,
    error: null,
};

// Login using DummyJSON.
export const loginUser = createAsyncThunk<
    { token: string; user: AuthUser },
    { username: string; password: string },
    { rejectValue: string }
>(
    'auth/login',
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await fetch(
                'https://dummyjson.com/auth/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        username: credentials.username,
                        password: credentials.password,
                        expiresInMins: 60,
                    }),
                },
            );

            const data = await response.json();

            if (!response.ok) {
                return rejectWithValue(data.message || 'Login failed.');
            }

            const token = data.accessToken || data.token;

            if (!token) {
                return rejectWithValue(
                    'Authentication token was not received.',
                );
            }

            await Keychain.setGenericPassword(
                data.username,
                token,
                { service: TOKEN_SERVICE },
            );

            return {
                token,
                user: {
                    id: data.id,
                    username: data.username,
                    firstName: data.firstName,
                    lastName: data.lastName,
                },
            };
        } catch {
            return rejectWithValue(
                'Unable to connect. Please check your internet connection.',
            );
        }
    },
);

// Simulated registration using DummyJSON.
export const registerUser = createAsyncThunk<
    void,
    {
        firstName: string;
        lastName: string;
        email: string;
        username: string;
        password: string;
    },
    { rejectValue: string }
>(
    'auth/register',
    async (userDetails, { rejectWithValue }) => {
        try {
            const response = await fetch(
                'https://dummyjson.com/users/add',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(userDetails),
                },
            );

            const data = await response.json();

            if (!response.ok) {
                return rejectWithValue(
                    data.message || 'Registration failed.',
                );
            }

            return;
        } catch {
            return rejectWithValue(
                'Unable to connect. Please check your internet connection.',
            );
        }
    },
);

// Removes the saved login token from secure device storage.
export const logoutUser = createAsyncThunk<
    void,
    void,
    { rejectValue: string }
>(
    'auth/logout',
    async (_, { rejectWithValue }) => {
        try {
            await Keychain.resetGenericPassword({
                service: TOKEN_SERVICE,
            });
        } catch {
            return rejectWithValue(
                'Could not securely clear the saved login. Please try again.',
            );
        }
    },
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setSession: (state, action) => {
            state.token = action.payload;
        },
        logout: (state) => {
            state.token = null;
            state.user = null;
            state.error = null;
        },
        clearAuthError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Login
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.token = action.payload.token;
                state.user = action.payload.user;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Login failed.';
            })

            // Registration
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Registration failed.';
            })

            // Logout
            .addCase(logoutUser.pending, (state) => {
                state.error = null;
            })
            .addCase(logoutUser.fulfilled, (state) => {
                state.token = null;
                state.user = null;
                state.error = null;
            })
            .addCase(logoutUser.rejected, (state, action) => {
                state.error =
                    action.payload || 'Unable to log out. Please try again.';
            });
    },
});

export const { setSession, logout, clearAuthError } = authSlice.actions;

export default authSlice.reducer;
