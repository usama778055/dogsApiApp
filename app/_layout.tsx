import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { Image, Text, TouchableOpacity, View } from 'react-native';

// import { Image, Text, TouchableOpacity, View } from 'react-native';
import 'react-native-reanimated';


import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};
function CustomDrawerContent() {
  return (
    <View style={{ flex: 1, paddingTop: 50 }}>
      
      {/* Home */}
      <TouchableOpacity
        style={{ flexDirection: 'row', padding: 16 }}
        onPress={() => router.push('/')}
      >
        <Ionicons name="home" size={22} />
        <Text style={{ marginLeft: 10 }}>Home</Text>
      </TouchableOpacity>

      {/* About */}
      <TouchableOpacity
        style={{ flexDirection: 'row', padding: 16 }}
        onPress={() => router.push('/about')}
      >
        <Ionicons name="information-circle" size={22} />
        <Text style={{ marginLeft: 10 }}>About</Text>
      </TouchableOpacity>

      {/* Divider */}
      <View style={{ height: 1, backgroundColor: '#ddd', marginVertical: 10 }} />

      {/* Logout */}
      <TouchableOpacity
        style={{ flexDirection: 'row', padding: 16 }}
        onPress={() => alert('Logout')}
      >
        <Ionicons name="log-out" size={22} color="red" />
        <Text style={{ marginLeft: 10, color: 'red' }}>Logout</Text>
      </TouchableOpacity>

    </View>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const logo = require('../assets/images/DA_Logo.png');

  return (
    <Drawer
    screenOptions={{
    drawerPosition: 'right', // 👈 YAHAN CHANGE
  }}
      drawerContent={() => <CustomDrawerContent />}
    >
      <Drawer.Screen name="(tabs)" options={{ title: 'Home',
      headerTitle: () => (
      <Image
        source={logo}
        style={{ width: 120, height: 40, resizeMode: 'contain' }}
      />), }} />
      {/* <Drawer.Screen name="about" options={({navigation}:any)=>({ title: 'About', headerLeft:()=>(<Ionicons size={20} name='arrow-back' onPress={() => router.push('/')}/>) })} /> */}
    </Drawer>
  );
}
