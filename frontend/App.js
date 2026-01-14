// TECHswap App with Drawer Navigation - SDK 54 Compatible
import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { View, ActivityIndicator, Text, TouchableOpacity, StyleSheet } from 'react-native';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import AdminPanelScreen from './src/screens/AdminPanelScreen';
import EmployeeViewScreen from './src/screens/EmployeeViewScreen';
import ReportsScreen from './src/screens/ReportsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SecurityScreen from './src/screens/SecurityScreen';
import KYCScreen from './src/screens/KYCScreen';
import BankDetailsScreen from './src/screens/BankDetailsScreen';
import TransactionsScreen from './src/screens/TransactionsScreen';
import SupportScreen from './src/screens/SupportScreen';
import LPScreen from './src/screens/LPScreen';
import MainWalletScreen from './src/screens/MainWalletScreen';
import TotalUSDTSreen from './src/screens/TotalUSDTSreen';
import TotalINRScreen from './src/screens/TotalINRScreen';
import { loadAuth, saveAuth, clearAuth } from './src/utils/auth';

const Drawer = createDrawerNavigator();

// Create Auth Context
export const AuthContext = React.createContext();

// Custom Drawer Content with Logout
const CustomDrawerContent = (props) => {
  const { state, navigation } = props;
  const { logoutUser } = React.useContext(AuthContext);

  const handleLogout = () => {
    logoutUser();
    navigation.closeDrawer();
  };

  return (
    <View style={styles.drawerContainer}>
      <View style={styles.drawerHeader}>
        <Text style={styles.drawerTitle}>TECHswap</Text>
        <Text style={styles.drawerSubtitle}>Fintech Platform</Text>
      </View>
      
      <View style={styles.drawerItems}>
        {state.routes.map((route, index) => {
          if (route.name === 'Logout') return null;
          
          const isFocused = state.index === index;
          
          return (
            <TouchableOpacity
              key={route.key}
              style={[styles.drawerItem, isFocused && styles.drawerItemActive]}
              onPress={() => navigation.navigate(route.name)}
            >
              <Text style={[styles.drawerItemText, isFocused && styles.drawerItemTextActive]}>
                {route.params?.drawerLabel || route.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default function App() {
  const [authState, setAuthState] = useState({ 
    token: null, 
    role: null, 
    username: null, 
    assets: { inr_balance: 0, usdt_balance: 0 } 
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Test backend connection
    fetch('http://192.168.31.171:4000')
      .then(res => console.log("✅ Backend connected - status:", res.status))
      .catch(err => console.log("❌ Backend error:", err.message));
    
    // Load saved auth
    const loadSavedAuth = async () => {
      try {
        const saved = await loadAuth();
        if (saved?.token) setAuthState(saved);
      } catch (error) {
        console.error('Failed to load auth:', error);
      } finally {
        setLoading(false);
      }
    };
    loadSavedAuth();
  }, []);

  const loginUser = async (data) => {
    const userData = {
      token: data.token,
      role: data.role,
      username: data.username,
      assets: data.assets || { inr_balance: 0, usdt_balance: 0 }
    };
    await saveAuth(userData);
    setAuthState(userData);
  };

  const logoutUser = async () => {
    await clearAuth();
    setAuthState({ 
      token: null, 
      role: null, 
      username: null, 
      assets: { inr_balance: 0, usdt_balance: 0 } 
    });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color="#22c55e" size="large" />
        <Text style={styles.loadingText}>Loading TECHswap...</Text>
      </View>
    );
  }

  return (
    <AuthContext.Provider value={{ authState, loginUser, logoutUser }}>
      <NavigationContainer>
        {!authState.token ? (
          // Show Login when not authenticated
          <LoginScreen />
        ) : (
          // Show Drawer when authenticated
          <Drawer.Navigator
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
              headerStyle: { backgroundColor: '#0a0a0a' },
              headerTintColor: '#ffffff',
              headerTitleStyle: { fontWeight: 'bold' },
              drawerStyle: { width: 280 },
            }}
          >
            <Drawer.Screen 
              name="Home" 
              component={HomeScreen}
              options={{ 
                title: 'Dashboard',
                drawerLabel: 'Dashboard',
                headerShown: true
              }}
            />
            
            {/* Admin-only screens */}
            {authState.role === 'ADMIN' && (
              <Drawer.Screen 
                name="AdminPanel" 
                component={AdminPanelScreen}
                options={{ 
                  title: 'Admin Panel',
                  drawerLabel: 'Admin Panel',
                  headerShown: true
                }}
              />
            )}
            
            {/* Employee view screen */}
            {authState.role === 'EMPLOYEE' && (
              <Drawer.Screen 
                name="EmployeeView" 
                component={EmployeeViewScreen}
                options={{ 
                  title: 'Employee View',
                  drawerLabel: 'Employee View',
                  headerShown: true
                }}
              />
            )}
            
            {/* Common screens */}
            <Drawer.Screen 
              name="Reports" 
              component={ReportsScreen}
              options={{ 
                title: 'Reports',
                drawerLabel: 'Reports',
                headerShown: true
              }}
            />
            <Drawer.Screen 
              name="Profile" 
              component={ProfileScreen}
              options={{ 
                title: 'Profile',
                drawerLabel: 'Profile',
                headerShown: true
              }}
            />
            <Drawer.Screen 
              name="Security" 
              component={SecurityScreen}
              options={{ 
                title: 'Security',
                drawerLabel: 'Security',
                headerShown: true
              }}
            />
            <Drawer.Screen 
              name="KYC" 
              component={KYCScreen}
              options={{ 
                title: 'KYC Verification',
                drawerLabel: 'KYC',
                headerShown: true
              }}
            />
            <Drawer.Screen 
              name="BankDetails" 
              component={BankDetailsScreen}
              options={{ 
                title: 'Bank Details',
                drawerLabel: 'Bank Details',
                headerShown: true
              }}
            />
            <Drawer.Screen 
              name="Transactions" 
              component={TransactionsScreen}
              options={{ 
                title: 'Transactions',
                drawerLabel: 'Transactions',
                headerShown: true
              }}
            />
            <Drawer.Screen 
              name="Support" 
              component={SupportScreen}
              options={{ 
                title: 'Support',
                drawerLabel: 'Support',
                headerShown: true
              }}
            />
            <Drawer.Screen 
              name="LPScreen" 
              component={LPScreen}
              options={{ 
                title: 'Total LP',
                drawerLabel: 'TOTAL LP',
                headerShown: true
              }}
            />
            <Drawer.Screen 
              name="MainWalletScreen" 
              component={MainWalletScreen}
              options={{ 
                title: 'Main Wallet',
                drawerLabel: 'MAIN WALLET',
                headerShown: true
              }}
            />
            <Drawer.Screen 
              name="TotalUSDTSreen" 
              component={TotalUSDTSreen}
              options={{ 
                title: 'Total USDT',
                drawerLabel: 'TOTAL USDT',
                headerShown: true
              }}
            />
            <Drawer.Screen 
              name="TotalINRScreen" 
              component={TotalINRScreen}
              options={{ 
                title: 'Total INR',
                drawerLabel: 'TOTAL INR',
                headerShown: true
              }}
            />
          </Drawer.Navigator>
        )}
      </NavigationContainer>
    </AuthContext.Provider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a0a0a',
  },
  loadingText: {
    color: '#ffffff',
    fontSize: 16,
    marginTop: 16,
  },
  drawerContainer: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  drawerHeader: {
    padding: 24,
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  drawerTitle: {
    color: '#22c55e',
    fontSize: 24,
    fontWeight: 'bold',
  },
  drawerSubtitle: {
    color: '#888888',
    fontSize: 14,
    marginTop: 4,
  },
  drawerItems: {
    flex: 1,
    paddingTop: 16,
  },
  drawerItem: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  drawerItemActive: {
    backgroundColor: '#22c55e',
  },
  drawerItemText: {
    color: '#ffffff',
    fontSize: 16,
  },
  drawerItemTextActive: {
    color: '#0a0a0a',
    fontWeight: '600',
  },
  logoutButton: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#333',
    backgroundColor: '#1a1a1a',
  },
  logoutText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});