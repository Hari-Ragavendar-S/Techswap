// Footer menu for TECHswap app
// Static menu bar that only navigates to screens (NO dynamic values)
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const FooterMenu = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.footerContainer}>
      {/* TOTAL LP - Navigates to LPScreen */}
      <TouchableOpacity 
        style={styles.footerItem}
        onPress={() => navigation.navigate('LPScreen')}
      >
        <Text style={styles.footerText}>TOTAL LP</Text>
      </TouchableOpacity>

      {/* MAIN WALLET - Navigates to MainWalletScreen */}
      <TouchableOpacity 
        style={styles.footerItem}
        onPress={() => navigation.navigate('MainWalletScreen')}
      >
        <Text style={styles.footerText}>MAIN WALLET</Text>
      </TouchableOpacity>

      {/* TOTAL USDT - Navigates to TotalUSDTSreen */}
      <TouchableOpacity 
        style={styles.footerItem}
        onPress={() => navigation.navigate('TotalUSDTSreen')}
      >
        <Text style={styles.footerText}>TOTAL USDT</Text>
      </TouchableOpacity>

      {/* TOTAL INR - Navigates to TotalINRScreen */}
      <TouchableOpacity 
        style={styles.footerItem}
        onPress={() => navigation.navigate('TotalINRScreen')}
      >
        <Text style={styles.footerText}>TOTAL INR</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  footerContainer: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#1a1a1a',
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  footerItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default FooterMenu;