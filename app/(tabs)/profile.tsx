import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Camera, Save, CreditCard as Edit3, Phone, Mail, MapPin, Calendar, Truck } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

export default function ProfileScreen() {
  const { userProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(userProfile || {});

  const handleSave = async () => {
    try {
      const { error } = await supabase
        .from('user_profiles')
        .update({
          name: editedProfile.name,
          address: editedProfile.address,
          contact_number: editedProfile.contact_number,
          date_of_birth: editedProfile.date_of_birth,
          employee_id: editedProfile.employee_id,
          assigned_colony: editedProfile.assigned_colony,
          vehicle_number: editedProfile.vehicle_number,
          supervisor_name: editedProfile.supervisor_name,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userProfile?.id);

      if (error) {
        Alert.alert('Error', 'Failed to update profile');
      } else {
        Alert.alert('Success', 'Profile updated successfully');
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'Failed to update profile');
    }
  };

  const getGradientColors = () => {
    switch (userProfile?.role) {
      case 'garbage_collector':
        return ['#4CAF50', '#45A049'];
      case 'colony_manager':
        return ['#2196F3', '#1976D2'];
      case 'government_authority':
        return ['#FF9800', '#F57C00'];
      default:
        return ['#4CAF50', '#45A049'];
    }
  };

  const renderField = (label: string, value: string, key: string, icon: React.ReactNode) => (
    <View style={styles.fieldContainer}>
      <View style={styles.fieldHeader}>
        {icon}
        <Text style={styles.fieldLabel}>{label}</Text>
      </View>
      {isEditing ? (
        <TextInput
          style={styles.fieldInput}
          value={editedProfile[key] || ''}
          onChangeText={(text) => setEditedProfile({ ...editedProfile, [key]: text })}
          placeholder={`Enter ${label.toLowerCase()}`}
        />
      ) : (
        <Text style={styles.fieldValue}>{value || 'Not provided'}</Text>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={getGradientColors()}
        style={styles.header}
      >
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <User size={40} color="#fff" />
            </View>
            <TouchableOpacity style={styles.cameraButton}>
              <Camera size={16} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.profileName}>{userProfile?.name}</Text>
          <Text style={styles.profileRole}>
            {userProfile?.role.replace('_', ' ').toUpperCase()}
          </Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Profile Information</Text>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => {
                if (isEditing) {
                  handleSave();
                } else {
                  setIsEditing(true);
                  setEditedProfile(userProfile || {});
                }
              }}
            >
              {isEditing ? (
                <>
                  <Save size={16} color="#4CAF50" />
                  <Text style={styles.editButtonText}>Save</Text>
                </>
              ) : (
                <>
                  <Edit3 size={16} color="#666" />
                  <Text style={[styles.editButtonText, { color: '#666' }]}>Edit</Text>
                </>
              )}
            </TouchableOpacity>
          </View>

          {renderField('Full Name', userProfile?.name || '', 'name', <User size={20} color="#666" />)}
          {renderField('Email', userProfile?.email || '', 'email', <Mail size={20} color="#666" />)}
          {renderField('Contact Number', userProfile?.contact_number || '', 'contact_number', <Phone size={20} color="#666" />)}
          {renderField('Address', userProfile?.address || '', 'address', <MapPin size={20} color="#666" />)}
          {renderField('Date of Birth', userProfile?.date_of_birth || '', 'date_of_birth', <Calendar size={20} color="#666" />)}
          {renderField('Employee ID', userProfile?.employee_id || '', 'employee_id', <User size={20} color="#666" />)}
          
          {userProfile?.role === 'garbage_collector' && (
            <>
              {renderField('Assigned Colony', userProfile?.assigned_colony || '', 'assigned_colony', <MapPin size={20} color="#666" />)}
              {renderField('Vehicle Number', userProfile?.vehicle_number || '', 'vehicle_number', <Truck size={20} color="#666" />)}
              {renderField('Supervisor Name', userProfile?.supervisor_name || '', 'supervisor_name', <User size={20} color="#666" />)}
            </>
          )}

          {isEditing && (
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => {
                setIsEditing(false);
                setEditedProfile(userProfile || {});
              }}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          )}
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
    paddingBottom: 40,
    alignItems: 'center',
  },
  profileHeader: {
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  profileRole: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 5,
    color: '#4CAF50',
  },
  fieldContainer: {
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
  fieldHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginLeft: 10,
  },
  fieldValue: {
    fontSize: 16,
    color: '#333',
  },
  fieldInput: {
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#f9f9f9',
  },
  cancelButton: {
    backgroundColor: '#f44336',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});