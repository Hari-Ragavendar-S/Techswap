// Drawer navigation for TECHswap app
// Shows different screens based on user role (Admin or Employee)
import React, { useContext } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { AuthContext } from '../../App';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import AdminPanelScreen from '../screens/AdminPanelScreen';
import EmployeeViewScreen from '../screens/EmployeeViewScreen';
import ReportsScreen from '../screens/ReportsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SecurityScreen from '../screens/SecurityScreen';
import KYCScreen from '../screens/KYCScreen';
import BankDetailsScreen from '../screens/BankDetailsScreen';
import TransactionsScreen from '../screens/TransactionsScreen';
import SupportScreen from '../screens/SupportScreen';
import LPScreen from '../screens/LPScreen';
import MainWalletScreen from '../screens/MainWalletScreen';
import TotalUSDTSreen from '../screens/TotalUSDTSreen';
import TotalINRScreen from '../screens/TotalINRScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  const { authState, logoutUser } = useContext(AuthContext);

  // If not logged in, only show Login screen
  if (!authState.token) {
    return (
      <Drawer.Navigator>
        <Drawer.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ title: 'Login to TECHswap' }}
        />
      </Drawer.Navigator>
    );
  }

  // For logged-in users, show all screens based on role
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#0a0a0a' },
        headerTintColor: '#ffffff',
        drawerStyle: { backgroundColor: '#1a1a1a' },
        drawerActiveTintColor: '#22c55e',
        drawerInactiveTintColor: '#888888',
      }}
    >
      <Drawer.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ title: 'Dashboard' }}
      />
      
      {/* Admin-only screens */}
      {authState.role === 'ADMIN' && (
        <Drawer.Screen 
          name="AdminPanel" 
          component={AdminPanelScreen}
          options={{ title: 'Admin Panel' }}
        />
      )}
      
      {/* Employee view screen */}
      {authState.role === 'EMPLOYEE' && (
        <Drawer.Screen 
          name="EmployeeView" 
          component={EmployeeViewScreen}
          options={{ title: 'Employee View' }}
        />
      )}
      
      {/* Common screens for all logged-in users */}
      <Drawer.Screen 
        name="Reports" 
        component={ReportsScreen}
        options={{ title: 'Reports' }}
      />
      <Drawer.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
      <Drawer.Screen 
        name="Security" 
        component={SecurityScreen}
        options={{ title: 'Security' }}
      />
      <Drawer.Screen 
        name="KYC" 
        component={KYCScreen}
        options={{ title: 'KYC Verification' }}
      />
      <Drawer.Screen 
        name="BankDetails" 
        component={BankDetailsScreen}
        options={{ title: 'Bank Details' }}
      />
      <Drawer.Screen 
        name="Transactions" 
        component={TransactionsScreen}
        options={{ title: 'Transactions' }}
      />
      <Drawer.Screen 
        name="Support" 
        component={SupportScreen}
        options={{ title: 'Support' }}
      />
      <Drawer.Screen 
        name="LPScreen" 
        component={LPScreen}
        options={{ title: 'Total LP' }}
      />
      <Drawer.Screen 
        name="MainWalletScreen" 
        component={MainWalletScreen}
        options={{ title: 'Main Wallet' }}
      />
      <Drawer.Screen 
        name="TotalUSDTSreen" 
        component={TotalUSDTSreen}
        options={{ title: 'Total USDT' }}
      />
      <Drawer.Screen 
        name="TotalINRScreen" 
        component={TotalINRScreen}
        options={{ title: 'Total INR' }}
      />
      
      {/* Logout option */}
      <Drawer.Screen 
        name="Logout"
        options={{ title: 'Logout' }}
      >
        {() => {
          // Trigger logout when this screen is accessed
          React.useEffect(() => {
            logoutUser();
          }, []);
          return null;
        }}
      </Drawer.Screen>
    </Drawer.Navigator>
  );
}