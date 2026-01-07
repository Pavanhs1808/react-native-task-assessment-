import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface Props {
  title: string;
  body: string;
  index?: number;
}

// Rainbow colors with subtle opacity
const rainbowColors = [
  ['rgba(255, 99, 132, 0.08)', 'rgba(255, 99, 132, 0.03)'],   // Red/Pink
  ['rgba(255, 159, 64, 0.08)', 'rgba(255, 159, 64, 0.03)'],   // Orange
  ['rgba(255, 205, 86, 0.08)', 'rgba(255, 205, 86, 0.03)'],   // Yellow
  ['rgba(75, 192, 192, 0.08)', 'rgba(75, 192, 192, 0.03)'],   // Teal
  ['rgba(54, 162, 235, 0.08)', 'rgba(54, 162, 235, 0.03)'],   // Blue
  ['rgba(153, 102, 255, 0.08)', 'rgba(153, 102, 255, 0.03)'], // Purple
  ['rgba(255, 99, 255, 0.08)', 'rgba(255, 99, 255, 0.03)'],   // Magenta
];

const PostCard: React.FC<Props> = ({ title, body, index = 0 }) => {
  // Cycle through rainbow colors based on index
  const gradientColors = rainbowColors[index % rainbowColors.length];
  
  return (
    <View style={styles.cardContainer}>
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.body}>{body}</Text>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: 12,
    // Enhanced shadow for iOS
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    // Enhanced shadow for Android
    elevation: 8,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#eee',
    overflow: 'hidden',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    color: '#333',
  },
  body: {
    fontSize: 14,
    color: '#444',
  },
});

export default PostCard;
