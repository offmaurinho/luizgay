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
          TESTE
        </Text>
      </View>
      <View style={styles.image2}>
        <Image
          style={styles.image}
          source="https://media.licdn.com/dms/image/v2/D4E03AQHjg6Uw0PJjDw/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1683740291409?e=1758758400&v=beta&t=WL6NmDMSuyOb1LDdLItDyDZ8F1aB2dzoKCf_99S4aCU"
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

