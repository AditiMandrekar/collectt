import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Animated,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Menu, Recycle, Users, TrendingUp, MapPin, Phone, Mail, Star } from 'lucide-react-native';
import Sidebar from '@/components/Sidebar';
import AuthModal from '@/components/AuthModal';
import { useAuth } from '@/contexts/AuthContext';
import { router } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function HomePage() {
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);
  const [isAuthModalVisible, setIsAuthModalVisible] = useState(false);
  const { user, userProfile } = useAuth();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideUpAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    if (user && userProfile) {
      router.push(`/(tabs)/${userProfile.role.replace('_', '-')}`);
    }
  }, [user, userProfile]);

  const services = [
    {
      icon: <Recycle size={40} color="#4CAF50" />,
      title: 'Waste Collection',
      description: 'Efficient waste collection from residential and commercial areas',
    },
    {
      icon: <Users size={40} color="#2196F3" />,
      title: 'Colony Management',
      description: 'Comprehensive colony data management and tracking',
    },
    {
      icon: <TrendingUp size={40} color="#FF9800" />,
      title: 'Analytics & Reports',
      description: 'Real-time analytics and detailed waste management reports',
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Collection Request',
      description: 'Garbage collectors log waste collection details',
    },
    {
      step: '02',
      title: 'Data Processing',
      description: 'System processes and validates submitted information',
    },
    {
      step: '03',
      title: 'Analytics Generation',
      description: 'Generate insights and reports for management',
    },
    {
      step: '04',
      title: 'Tracking & Monitoring',
      description: 'Real-time tracking and monitoring of operations',
    },
  ];

  const reviews = [
    {
      name: 'Rajesh Kumar',
      role: 'Garbage Collector',
      review: 'This app has made my daily work so much easier. The form is simple and quick to fill.',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Colony Manager',
      review: 'The analytics dashboard provides excellent insights into our waste management efficiency.',
      rating: 5,
    },
    {
      name: 'Dr. Amit Patel',
      role: 'Government Authority',
      review: 'Great tool for monitoring waste management across multiple colonies.',
      rating: 4,
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <LinearGradient
        colors={['#4CAF50', '#45A049']}
        style={styles.header}
      >
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setIsSidebarVisible(true)}
        >
          <Menu size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>EcoTrack</Text>
        <View style={styles.placeholder} />
      </LinearGradient>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <Animated.View
          style={[
            styles.heroSection,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideUpAnim }],
            },
          ]}
        >
          <Image
            source={{ uri: 'https://images.pexels.com/photos/2988232/pexels-photo-2988232.jpeg' }}
            style={styles.heroImage}
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)']}
            style={styles.heroOverlay}
          >
            <Text style={styles.heroTitle}>Smart Waste Management</Text>
            <Text style={styles.heroSubtitle}>
              Revolutionizing waste collection with technology and efficiency
            </Text>
            <TouchableOpacity
              style={styles.ctaButton}
              onPress={() => setIsAuthModalVisible(true)}
            >
              <Text style={styles.ctaButtonText}>Get Started</Text>
            </TouchableOpacity>
          </LinearGradient>
        </Animated.View>

        {/* Services Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Services</Text>
          <Text style={styles.sectionSubtitle}>
            Comprehensive waste management solutions for modern cities
          </Text>
          
          <View style={styles.servicesGrid}>
            {services.map((service, index) => (
              <Animated.View
                key={index}
                style={[
                  styles.serviceCard,
                  {
                    opacity: fadeAnim,
                    transform: [
                      {
                        translateY: slideUpAnim.interpolate({
                          inputRange: [0, 50],
                          outputRange: [0, 50 + index * 20],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <View style={styles.serviceIcon}>{service.icon}</View>
                <Text style={styles.serviceTitle}>{service.title}</Text>
                <Text style={styles.serviceDescription}>{service.description}</Text>
              </Animated.View>
            ))}
          </View>
        </View>

        {/* Process Section */}
        <View style={[styles.section, styles.processSection]}>
          <Text style={styles.sectionTitle}>How It Works</Text>
          <Text style={styles.sectionSubtitle}>
            Our streamlined process ensures efficient waste management
          </Text>
          
          <View style={styles.processSteps}>
            {processSteps.map((step, index) => (
              <Animated.View
                key={index}
                style={[
                  styles.processStep,
                  {
                    opacity: fadeAnim,
                    transform: [{ translateX: slideUpAnim }],
                  },
                ]}
              >
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{step.step}</Text>
                </View>
                <View style={styles.stepContent}>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.stepDescription}>{step.description}</Text>
                </View>
              </Animated.View>
            ))}
          </View>
        </View>

        {/* Reviews Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What Our Users Say</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.reviewsScroll}>
            {reviews.map((review, index) => (
              <Animated.View
                key={index}
                style={[
                  styles.reviewCard,
                  {
                    opacity: fadeAnim,
                    transform: [{ scale: fadeAnim }],
                  },
                ]}
              >
                <View style={styles.reviewHeader}>
                  <View style={styles.reviewAvatar}>
                    <Text style={styles.reviewAvatarText}>
                      {review.name.charAt(0)}
                    </Text>
                  </View>
                  <View style={styles.reviewInfo}>
                    <Text style={styles.reviewName}>{review.name}</Text>
                    <Text style={styles.reviewRole}>{review.role}</Text>
                  </View>
                </View>
                <View style={styles.reviewRating}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={16} color="#FFD700" fill="#FFD700" />
                  ))}
                </View>
                <Text style={styles.reviewText}>{review.review}</Text>
              </Animated.View>
            ))}
          </ScrollView>
        </View>

        {/* Contact Section */}
        <View style={[styles.section, styles.contactSection]}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
          <Text style={styles.sectionSubtitle}>
            Get in touch with our waste management team
          </Text>
          
          <View style={styles.contactInfo}>
            <View style={styles.contactItem}>
              <MapPin size={24} color="#4CAF50" />
              <Text style={styles.contactText}>
                123 Green Street, Eco City, EC 12345
              </Text>
            </View>
            <View style={styles.contactItem}>
              <Phone size={24} color="#4CAF50" />
              <Text style={styles.contactText}>+91 98765 43210</Text>
            </View>
            <View style={styles.contactItem}>
              <Mail size={24} color="#4CAF50" />
              <Text style={styles.contactText}>info@ecotrack.com</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.contactButton}>
            <Text style={styles.contactButtonText}>Send Message</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Sidebar
        isVisible={isSidebarVisible}
        onClose={() => setIsSidebarVisible(false)}
        onShowAuth={() => {
          setIsSidebarVisible(false);
          setIsAuthModalVisible(true);
        }}
      />

      <AuthModal
        isVisible={isAuthModalVisible}
        onClose={() => setIsAuthModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
  },
  menuButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  placeholder: {
    width: 34,
  },
  scrollView: {
    flex: 1,
  },
  heroSection: {
    height: height * 0.4,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
    opacity: 0.9,
  },
  ctaButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  ctaButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  servicesContainer: {
    paddingVertical: 20,
  },
  serviceCard: {
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
    alignItems: 'center',
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 10,
    marginBottom: 5,
  },
  serviceDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  statsSection: {
    backgroundColor: '#f0f0f0',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  contactSection: {
    backgroundColor: '#fff',
  },
  contactInfo: {
    marginBottom: 30,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  contactText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 15,
    flex: 1,
  },
  contactButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
    marginBottom: 30,
  },
  servicesGrid: {
    gap: 20,
  },
  serviceCard: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  serviceIcon: {
    marginBottom: 15,
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  serviceDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  processSection: {
    backgroundColor: '#f8f9fa',
  },
  processSteps: {
    gap: 20,
  },
  processStep: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  stepNumber: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  stepNumberText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  stepDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  reviewsScroll: {
    paddingLeft: 20,
  },
  reviewCard: {
    width: Dimensions.get('window').width * 0.8,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  reviewAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  reviewAvatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  reviewInfo: {
    flex: 1,
  },
  reviewName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  reviewRole: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  reviewRating: {
    flexDirection: 'row',
    marginBottom: 10,
    gap: 2,
  },
  reviewText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  contactSection: {
    backgroundColor: '#f8f9fa',
  },
  contactInfo: {
    gap: 20,
    marginBottom: 30,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  contactText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 15,
    flex: 1,
  },
  contactButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});