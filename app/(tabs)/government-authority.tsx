import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Users, Search, MapPin, ChartBar as BarChart3, Shield, FileText, TrendingUp } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

export default function GovernmentAuthorityDashboard() {
  const { userProfile } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [users, setUsers] = useState<any[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalCollectors: 0,
    totalManagers: 0,
    totalColonies: 0,
    totalWasteForms: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = users.filter(user => 
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (user.assigned_colony && user.assigned_colony.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setFilteredUsers(filtered);
    } else {
      setFilteredUsers(users);
    }
  }, [searchQuery, users]);

  const fetchData = async () => {
    try {
      // Fetch all user profiles
      const { data: profiles, error: profilesError } = await supabase
        .from('user_profiles')
        .select('*')
        .neq('role', 'government_authority');

      if (!profilesError && profiles) {
        setUsers(profiles);
        setFilteredUsers(profiles);
      }

      // Fetch waste forms count
      const { count: formsCount } = await supabase
        .from('waste_forms')
        .select('*', { count: 'exact', head: true });

      // Fetch colonies count
      const { count: coloniesCount } = await supabase
        .from('colonies')
        .select('*', { count: 'exact', head: true });

      if (profiles) {
        setStats({
          totalCollectors: profiles.filter(p => p.role === 'garbage_collector').length,
          totalManagers: profiles.filter(p => p.role === 'colony_manager').length,
          totalColonies: coloniesCount || 0,
          totalWasteForms: formsCount || 0,
        });
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const renderUserCard = ({ item }: { item: any }) => (
    <View style={styles.userCard}>
      <View style={styles.userHeader}>
        <View style={[
          styles.roleIndicator,
          { backgroundColor: item.role === 'garbage_collector' ? '#4CAF50' : '#2196F3' }
        ]}>
          <Users size={20} color="#fff" />
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{item.name}</Text>
          <Text style={styles.userEmail}>{item.email}</Text>
          <Text style={styles.userRole}>
            {item.role.replace('_', ' ').toUpperCase()}
          </Text>
        </View>
      </View>
      {item.assigned_colony && (
        <View style={styles.colonyInfo}>
          <MapPin size={16} color="#666" />
          <Text style={styles.colonyText}>Assigned: {item.assigned_colony}</Text>
        </View>
      )}
    </View>
  );

  const overviewCards = [
    {
      title: 'Garbage Collectors',
      value: stats.totalCollectors,
      icon: <Users size={28} color="#4CAF50" />,
      gradient: ['#E8F5E8', '#F1F8E9'],
    },
    {
      title: 'Colony Managers',
      value: stats.totalManagers,
      icon: <Shield size={28} color="#2196F3" />,
      gradient: ['#E3F2FD', '#F0F8FF'],
    },
    {
      title: 'Total Colonies',
      value: stats.totalColonies,
      icon: <MapPin size={28} color="#FF9800" />,
      gradient: ['#FFF3E0', '#FFF8E1'],
    },
    {
      title: 'Waste Forms',
      value: stats.totalWasteForms,
      icon: <FileText size={28} color="#9C27B0" />,
      gradient: ['#F3E5F5', '#FCE4EC'],
    },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#FF9800', '#F57C00']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Government Authority</Text>
        <Text style={styles.headerSubtitle}>
          Welcome back, {userProfile?.name}
        </Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Overview Stats */}
        <View style={styles.overviewGrid}>
          {overviewCards.map((card, index) => (
            <TouchableOpacity key={index} style={styles.overviewCard}>
              <LinearGradient
                colors={card.gradient}
                style={styles.overviewGradient}
              >
                <View style={styles.overviewIcon}>
                  {card.icon}
                </View>
                <Text style={styles.overviewValue}>{card.value}</Text>
                <Text style={styles.overviewTitle}>{card.title}</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        {/* Search Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>User Accounts</Text>
          
          <View style={styles.searchContainer}>
            <Search size={20} color="#666" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search by name, email, or colony..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <FlatList
            data={filteredUsers}
            renderItem={renderUserCard}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
          />
        </View>

        {/* Analytics Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>System Analytics</Text>
          
          <View style={styles.analyticsCard}>
            <View style={styles.analyticsHeader}>
              <TrendingUp size={24} color="#FF9800" />
              <Text style={styles.analyticsTitle}>Performance Overview</Text>
            </View>
            <View style={styles.analyticsContent}>
              <Text style={styles.analyticsText}>
                System-wide performance metrics and trends would be displayed here
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 30,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  content: {
    flex: 1,
  },
  overviewGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 15,
  },
  overviewCard: {
    width: (width - 55) / 2,
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  overviewGradient: {
    padding: 20,
    alignItems: 'center',
  },
  overviewIcon: {
    marginBottom: 10,
  },
  overviewValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  overviewTitle: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
    color: '#333',
  },
  userCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  roleIndicator: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  userRole: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },
  colonyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  colonyText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  analyticsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  analyticsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  analyticsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginLeft: 10,
  },
  analyticsContent: {
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  analyticsText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});