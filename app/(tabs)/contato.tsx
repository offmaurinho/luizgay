import { Image } from 'expo-image';
import { Text} from 'react-native';
import { StyleSheet, View } from 'react-native';

const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.image1}>
        <Text style={styles.text}>
          FORAGIDO
        </Text>
      </View>
      <View style={styles.image1}>
        <Image
          style={styles.image}
          source="https://media.licdn.com/dms/image/v2/D4D03AQFYen-2gsfo_A/profile-displayphoto-crop_800_800/B4DZenFjoLGkAI-/0/1750854942296?e=1758758400&v=beta&t=PNdYGkWtGg9tJEj7FOUs5Z_56uE75CrhbarahToUHD8"
          placeholder={{ blurhash }}
          contentFit="contain"
          transition={1000}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#c41d1d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    flex: 1,
    width: '100%',
    backgroundColor: '#0553',
  },
  image1: {
    flex: 1,
    width: '100%',
    backgroundColor: '#0553',
    alignItems: 'center',
    justifyContent: 'center'
  },
  image2: {
    flex: 1,
    width: '100%',
    backgroundColor: '#0553',
  },
  text: {
    fontSize: 200,
    color: 'white',
    fontWeight: 'bold'
  }
});

