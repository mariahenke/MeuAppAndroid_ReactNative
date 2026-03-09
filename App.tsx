import React, {useState} from 'react';
import {StyleSheet, Text, View, Button, Alert} from 'react-native';

export default function App(){
    const [mensagem, setMensagem]=useState('Hello Word!');

    return (
        <View style={styles.container}>
            <Text style = {styles.texto}> {mensagem}</Text>

            <Button
            title="Clique aqui"
            onPress={() => {
                setMensagem('Botão clicado!');
                Alert.alert ('Sucesso', 'Você clicou no botão');
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor: 'pink',
        alignItems:'center',
        justifyContent:'center'
        },
    texto: {
        fontSize:24,
        fontWeight:'bold',
        marginBottom:20,
        },
    });