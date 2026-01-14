import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import AdminPanelScreen from '../screens/AdminPanelScreen';
import EmployeeViewScreen from '../screens/EmployeeViewScreen';
import ReportsScreen from '../screens/ReportsScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { authState, loading } = useContext(AuthContext); // Changed from 'user' to 'authState'

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color="#1E3A8A" size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!authState.token ? ( // Check token instead of user
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            {authState.role === 'ADMIN' && (
              <Stack.Screen name="AdminPanel" component={AdminPanelScreen} />
            )}
            {authState.role === 'EMPLOYEE' && (
              <Stack.Screen name="EmployeeView" component={EmployeeViewScreen} />
            )}
            <Stack.Screen name="Reports" component={ReportsScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
  },
});