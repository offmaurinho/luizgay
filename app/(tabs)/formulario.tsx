import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ImageBackground, TextInput } from 'react-native';

export default function App(){
    return(<SafeAreaView style={styles.container}>
        <Text style={styles.titulo}>Fale Conosco</Text>
        <TextInput
            style={styles.campoTexto}
        />
        <TouchableOpacity style={styles.botao}>
            Enviar
        </TouchableOpacity>
    </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container:{
        flex:1
    },
    titulo:{
        fontSize:45,
        padding:5,
        alignItems: 'center',
        textAlign: 'center'
    },
    campoTexto:{
        backgroundColor: '#fff',
        color: '#000',
        width: '80%',
        height: 45
    },
    botao:{
        backgroundColor: '#21468cff',
        color: '#ff',
        textAlign: 'center',
        padding: 10
    }
});