import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FileText, Camera, Save, MapPin, Weight, Trash2, SquareCheck as CheckSquare, Square } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import { router } from 'expo-router';

const wasteTypes = [
  'Organic Waste',
  'Plastic Waste',
  'Paper Waste',
  'Glass Waste',
  'Metal Waste',
  'Electronic Waste',
  'Hazardous Waste',
  'Construction Debris',
];

export default function WasteFormScreen() {
  const { userProfile } = useAuth();
  const [formData, setFormData] = useState({
    colonyName: '',
    colonyAddress: '',
    wasteTypes: [] as string[],
    weight: '',
    wasteImages: [] as string[],
  });
  const [loading, setLoading] = useState(false);

  const toggleWasteType = (type: string) => {
    const updatedTypes = formData.wasteTypes.includes(type)
      ? formData.wasteTypes.filter(t => t !== type)
      : [...formData.wasteTypes, type];
    
    setFormData({ ...formData, wasteTypes: updatedTypes });
  };

  const handleSubmit = async () => {
    if (!formData.colonyName || !formData.colonyAddress || !formData.weight) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    if (formData.wasteTypes.length === 0) {
      Alert.alert('Error', 'Please select at least one waste type');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase
        .from('waste_forms')
        .insert({
          collector_id: userProfile?.id || '',
          colony_name: formData.colonyName,
          colony_address: formData.colonyAddress,
          waste_types: formData.wasteTypes,
          weight: parseFloat(formData.weight),
          waste_images: formData.wasteImages,
        });

      if (error) {
        Alert.alert('Error', 'Failed to submit form');
      } else {
        Alert.alert('Success', 'Waste form submitted successfully!');
        // Reset form
        setFormData({
          colonyName: '',
          colonyAddress: '',
          wasteTypes: [],
          weight: '',
          wasteImages: [],
        });
        router.back();
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      Alert.alert('Error', 'Failed to submit form');
    } finally {
      setLoading(false);
    }
  };

  const pickImage = () => {
    // In a real app, this would use expo-image-picker
    Alert.alert('Camera', 'Image picker would be implemented here');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#4CAF50', '#45A049']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Waste Collection Form</Text>
        <Text style={styles.headerSubtitle}>
          Log your waste collection details
        </Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Colony Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Colony Information</Text>
          
          <View style={styles.inputGroup}>
            <View style={styles.inputHeader}>
              <MapPin size={20} color="#4CAF50" />
              <Text style={styles.inputLabel}>Colony Name *</Text>
            </View>
            <TextInput
              style={styles.input}
              value={formData.colonyName}
              onChangeText={(text) => setFormData({ ...formData, colonyName: text })}
              placeholder="Enter colony name"
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.inputHeader}>
              <MapPin size={20} color="#4CAF50" />
              <Text style={styles.inputLabel}>Colony Address *</Text>
            </View>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.colonyAddress}
              onChangeText={(text) => setFormData({ ...formData, colonyAddress: text })}
              placeholder="Enter colony address"
              multiline
              numberOfLines={3}
            />
          </View>
        </View>

        {/* Waste Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Waste Information</Text>
          
          <View style={styles.inputGroup}>
            <View style={styles.inputHeader}>
              <Trash2 size={20} color="#4CAF50" />
              <Text style={styles.inputLabel}>Type of Waste *</Text>
            </View>
            <View style={styles.checkboxContainer}>
              {wasteTypes.map((type) => (
                <TouchableOpacity
                  key={type}
                  style={styles.checkboxItem}
                  onPress={() => toggleWasteType(type)}
                >
                  {formData.wasteTypes.includes(type) ? (
                    <CheckSquare size={20} color="#4CAF50" />
                  ) : (
                    <Square size={20} color="#666" />
                  )}
                  <Text style={styles.checkboxLabel}>{type}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.inputHeader}>
              <Weight size={20} color="#4CAF50" />
              <Text style={styles.inputLabel}>Weight (kg) *</Text>
            </View>
            <TextInput
              style={styles.input}
              value={formData.weight}
              onChangeText={(text) => setFormData({ ...formData, weight: text })}
              placeholder="Enter weight in kg"
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Image Upload */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upload Images</Text>
          
          <TouchableOpacity style={styles.imageUpload} onPress={pickImage}>
            <Camera size={40} color="#666" />
            <Text style={styles.imageUploadText}>Tap to capture waste images</Text>
            <Text style={styles.imageUploadSubtext}>
              Upload photos as proof of collection
            </Text>
          </TouchableOpacity>
        </View>

        {/* Submit Button */}
        <View style={styles.submitSection}>
          <TouchableOpacity
            style={[styles.submitButton, loading && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Save size={20} color="#fff" />
            <Text style={styles.submitButtonText}>
              {loading ? 'Submitting...' : 'Submit Form'}
            </Text>
          </TouchableOpacity>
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
    fontSize: 24,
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
  section: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginLeft: 10,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  checkboxContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  checkboxItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
  },
  imageUpload: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#ddd',
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 40,
    alignItems: 'center',
  },
  imageUploadText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginTop: 10,
  },
  imageUploadSubtext: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  submitSection: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  submitButtonDisabled: {
    backgroundColor: '#ccc',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
});