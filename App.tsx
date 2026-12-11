
import React from 'react';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store } from './src/app/store';

function App() {
    return (
        <Provider store={store}>
            <SafeAreaProvider>
                {/* Application navigation will be added here */}
            </SafeAreaProvider>
        </Provider>
    );
}

export default App;
