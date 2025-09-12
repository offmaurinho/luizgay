import { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ImageBackground, TextInput } from 'react-native';
import { supabase} from '../../src/supabaseClient';
import Toast  from 'react-native-toast-message';

export default function App(){
    const [textNome, setNome] = useState('');
    const [textEmail, setEmail] = useState('');
    const [textMsg, setMsg] = useState('');

    const dados = {
        nome: textNome,
        email: textEmail,
        msg : textMsg
    }

    const enviarDados = async () =>{
        const {data, error} = await supabase
            .from('contato')
            .insert([
                {nome: dados.nome, email: dados.email, msg: dados.msg}
            ])
            .select();

        if(dados.email === ""){
            Toast.show({
                type: "error",
                text1: "Erro!",
                text2: "Erro ao cadastrar"
            });
        }else{
            Toast.show({
                type: "success",
                text1: "Sucesso!",
                text2: "Dados gravados com sucesso"
            });
            setNome('');
            setEmail('');
            setMsg('');
        }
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
                <TouchableOpacity style={styles.botao} onPress={enviarDados}>
                    Enviar
                </TouchableOpacity>
                <Toast />   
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