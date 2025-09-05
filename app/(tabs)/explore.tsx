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
      <View style={styles.image2}>
        <Image
          style={styles.image}
          source="https://media.licdn.com/dms/image/v2/D4E03AQFcEXuReJLrPA/profile-displayphoto-shrink_800_800/B4EZV2Wqn3GYAc-/0/1741447409273?e=1758758400&v=beta&t=5-pMpjFWns87dyV6opv8n_uF3Vsof8Vg0CQPTxf1Z-4"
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

