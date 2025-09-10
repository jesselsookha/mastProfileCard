import { Image, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image 
          style={styles.image}
          source={require('./assets/icon.png')}
        />
        <Text style={styles.nameText}>Johnny Cage</Text>
        <Text style={styles.description}>
          Mobile App Developer - Learning UI and UX
        </Text>
        <View style={styles.flexDemo}>
          <View><Text>A</Text></View>
          <View><Text>B</Text></View>
          <View><Text>C</Text></View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: 300, 
    padding: 20, 
    borderRadius: 10, 
    backgroundColor: '#fff',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  image: {
    width: 100, 
    height: 100,
    borderRadius: 50, 
    marginBottom: 16,
  },
  nameText:{
    fontSize: 20, 
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
  },
  // flexbox layout 
  flexDemo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    height: 100, 
    backgroundColor: '#eaeaea', 
    borderRadius: 8, 
    padding: 10, 
    marginTop: 12,
  },
});
