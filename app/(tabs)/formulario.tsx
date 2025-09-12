import { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ImageBackground, TextInput } from 'react-native';
import { supabase} from '../../src/supabaseClient';

export default function App(){
    const [textNome, setNome] = useState('');
    const [textEmail, setEmail] = useState('');
    const [textMsg, setMsg] = useState('');

    const dados = {
        nome: textNome,
        email: textEmail,
        msg : textMsg
    }

    const enviar =()=>{
        window.alert(textNome+' '+textEmail+' '+textMsg);
    }
    return(
        <ImageBackground>
            <SafeAreaView style={styles.container}>
                <Text style={styles.titulo}>Fale Conosco</Text>
                <TextInput
                    style={styles.campoTexto}
                    value={textNome}
                    onChangeText={setNome}
                    placeholder='Informe seu nome'
                    autoFocus
                />
                <TextInput
                    style={styles.campoTexto}
                    value={textEmail}
                    onChangeText={setEmail}
                    placeholder='Informe seu email'
                />
                <TextInput
                    style={styles.campoTexto}
                    value={textMsg}
                    onChangeText={setMsg}
                    placeholder='Digite sua mensagem'
                />
                <TouchableOpacity style={styles.botao} onPress={enviar}>
                    Enviar
                </TouchableOpacity>
            </SafeAreaView>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor: '#fff',
        width: '100%',
        verticalAlign:'middle',
        alignItems: 'center'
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
        height: 45,
        borderColor: '#000',
        borderWidth:1,
        borderRadius:10,
        marginBottom:5
    },
    botao:{
        backgroundColor: '#21468cff',
        color: '#ff',
        textAlign: 'center',
        padding: 10,
        width: '50%',
        borderRadius:10,
        fontFamily: 'sans-serif'
    }
});