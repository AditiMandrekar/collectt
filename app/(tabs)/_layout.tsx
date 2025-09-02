import { Tabs } from 'expo-router';
import { Chrome as Home, User, ChartBar as BarChart3, Users } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

export default function TabLayout() {
  const { userProfile } = useAuth();

  if (!userProfile) {
    return null;
  }

  const getTabsForRole = () => {
    switch (userProfile.role) {
      case 'garbage_collector':
        return (
          <Tabs
            screenOptions={{
              headerShown: false,
              tabBarActiveTintColor: '#4CAF50',
              tabBarInactiveTintColor: '#999',
              tabBarStyle: {
                backgroundColor: '#fff',
                borderTopWidth: 1,
                borderTopColor: '#f0f0f0',
              },
            }}
          >
            <Tabs.Screen
              name="garbage-collector"
              options={{
                title: 'Dashboard',
                tabBarIcon: ({ size, color }) => (
                  <Home size={size} color={color} />
                ),
              }}
            />
            <Tabs.Screen
              name="waste-form"
              options={{
                title: 'Waste Form',
                tabBarIcon: ({ size, color }) => (
                  <BarChart3 size={size} color={color} />
                ),
              }}
            />
            <Tabs.Screen
              name="profile"
              options={{
                title: 'Profile',
                tabBarIcon: ({ size, color }) => (
                  <User size={size} color={color} />
                ),
              }}
            />
          </Tabs>
        );
      
      case 'colony_manager':
        return (
          <Tabs
            screenOptions={{
              headerShown: false,
              tabBarActiveTintColor: '#2196F3',
              tabBarInactiveTintColor: '#999',
              tabBarStyle: {
                backgroundColor: '#fff',
                borderTopWidth: 1,
                borderTopColor: '#f0f0f0',
              },
            }}
          >
            <Tabs.Screen
              name="colony-manager"
              options={{
                title: 'Dashboard',
                tabBarIcon: ({ size, color }) => (
                  <Home size={size} color={color} />
                ),
              }}
            />
            <Tabs.Screen
              name="analytics"
              options={{
                title: 'Analytics',
                tabBarIcon: ({ size, color }) => (
                  <BarChart3 size={size} color={color} />
                ),
              }}
            />
            <Tabs.Screen
              name="colonies"
              options={{
                title: 'Colonies',
                tabBarIcon: ({ size, color }) => (
                  <Users size={size} color={color} />
                ),
              }}
            />
            <Tabs.Screen
              name="profile"
              options={{
                title: 'Profile',
                tabBarIcon: ({ size, color }) => (
                  <User size={size} color={color} />
                ),
              }}
            />
          </Tabs>
        );
      
      case 'government_authority':
        return (
          <Tabs
            screenOptions={{
              headerShown: false,
              tabBarActiveTintColor: '#FF9800',
              tabBarInactiveTintColor: '#999',
              tabBarStyle: {
                backgroundColor: '#fff',
                borderTopWidth: 1,
                borderTopColor: '#f0f0f0',
              },
            }}
          >
            <Tabs.Screen
              name="government-authority"
              options={{
                title: 'Dashboard',
                tabBarIcon: ({ size, color }) => (
                  <Home size={size} color={color} />
                ),
              }}
            />
            <Tabs.Screen
              name="accounts"
              options={{
                title: 'Accounts',
                tabBarIcon: ({ size, color }) => (
                  <Users size={size} color={color} />
                ),
              }}
            />
            <Tabs.Screen
              name="tracking"
              options={{
                title: 'Tracking',
                tabBarIcon: ({ size, color }) => (
                  <BarChart3 size={size} color={color} />
                ),
              }}
            />
          </Tabs>
        );
      
      default:
        return null;
    }
  };

  return getTabsForRole();
}