import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ChartBar as BarChart3, Users, FileText, Download, TrendingUp, MapPin, Calendar } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

const { width } = Dimensions.get('window');

export default function ColonyManagerDashboard() {
  const { userProfile } = useAuth();
  const [stats, setStats] = useState({
    totalForms: 0,
    totalWeight: 0,
    coloniesCount: 0,
    todayForms: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Fetch all waste forms
      const { data: forms, error } = await supabase
        .from('waste_forms')
        .select('weight, colony_name, created_at');

      if (!error && forms) {
        const today = new Date().toISOString().split('T')[0];
        const todayForms = forms.filter(f => f.created_at.startsWith(today));
        
        setStats({
          totalForms: forms.length,
          totalWeight: forms.reduce((sum, form) => sum + form.weight, 0),
          coloniesCount: new Set(forms.map(f => f.colony_name)).size,
          todayForms: todayForms.length,
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const exportToCSV = async () => {
    try {
      const { data: forms, error } = await supabase
        .from('waste_forms')
        .select('*');

      if (!error && forms) {
        // In a real app, you would use a library to generate and download CSV
        console.log('CSV Export:', forms);
        alert('CSV export functionality would be implemented here');
      }
    } catch (error) {
      console.error('Error exporting data:', error);
    }
  };

  const statsCards = [
    {
      title: 'Total Forms',
      value: stats.totalForms,
      icon: <FileText size={24} color="#4CAF50" />,
      color: '#4CAF50',
    },
    {
      title: 'Total Weight',
      value: `${stats.totalWeight}kg`,
      icon: <BarChart3 size={24} color="#2196F3" />,
      color: '#2196F3',
    },
    {
      title: 'Colonies',
      value: stats.coloniesCount,
      icon: <MapPin size={24} color="#FF9800" />,
      color: '#FF9800',
    },
    {
      title: 'Today Forms',
      value: stats.todayForms,
      icon: <Calendar size={24} color="#9C27B0" />,
      color: '#9C27B0',
    },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#2196F3', '#1976D2']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Colony Manager</Text>
        <Text style={styles.headerSubtitle}>
          Welcome back, {userProfile?.name}
        </Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {statsCards.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: `${stat.color}20` }]}>
                {stat.icon}
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.title}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <TouchableOpacity style={styles.actionButton}>
            <Users size={24} color="#2196F3" />
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>View Waste Forms</Text>
              <Text style={styles.actionDescription}>
                Review submissions from garbage collectors
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <MapPin size={24} color="#4CAF50" />
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Manage Colonies</Text>
              <Text style={styles.actionDescription}>
                Add or update colony information
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={exportToCSV}>
            <Download size={24} color="#FF9800" />
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Export Data</Text>
              <Text style={styles.actionDescription}>
                Download analytics as CSV file
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Analytics Chart Placeholder */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Weekly Overview</Text>
          <View style={styles.chartContainer}>
            <View style={styles.chartPlaceholder}>
              <TrendingUp size={40} color="#2196F3" />
              <Text style={styles.chartText}>
                Analytics chart would be implemented here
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 15,
  },
  statCard: {
    width: (width - 55) / 2,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  statIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  statLabel: {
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
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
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
  actionContent: {
    flex: 1,
    marginLeft: 15,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  actionDescription: {
    fontSize: 12,
    color: '#666',
  },
  chartContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  chartPlaceholder: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  chartText: {
    fontSize: 14,
    color: '#666',
    marginTop: 10,
    textAlign: 'center',
  },
});