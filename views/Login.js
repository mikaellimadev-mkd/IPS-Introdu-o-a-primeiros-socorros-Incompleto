import React, {useState,useEffect} from 'react';
import { KeyboardAvoidingView, TextInput, TouchableOpacity, Image, Text, View} from 'react-native';
import {css} from '../assets/css/Css';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuthentication from 'expo-local-authentication';
import config from '../config/config';

export default function Login({navigation})
{
    const [display, setDisplay]=useState('none');
    const [email, setEmail]=useState(null);
    const [password, setPassword]=useState(null);
    const [login, setLogin]=useState(false);
    const [message,setMessage]=useState(null);

    useEffect(()=>{
        verifyLogin();
    },[]);
    
    useEffect(()=>{
        if(login === true){
            biometric();
        }
    },[login]);
    
    //Verifica se o usuário já possui algum login
    async function verifyLogin()
    {
        let response=await AsyncStorage.getItem('userData');
        let json=await JSON.parse(response);
        if(json !== null){
            setEmail(json.email);
            setPassword(json.password);
            setLogin(true);
        }
    }
    

    //Biometria
async function biometric()
{
    let compatible= await LocalAuthentication.hasHardwareAsync();
    if(compatible){
        let biometricRecords = await LocalAuthentication.isEnrolledAsync();
        if(!biometricRecords){
            alert('Biometria não cadastrada');
        }else{
            let result=await  LocalAuthentication.authenticateAsync();
            if(result.success){
                sendForm();
            }else{
                setEmail(null);
                setPassword(null);
            }
        }
    }
}


    //Envio do formulário de login
    async function sendForm()
{
    let response=await fetch(`${config.urlRootNode}login`,{
        method: 'POST',
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    });
    let json=await response.json();
    if(json === 'error'){
        setDisplay('flex');
        setMessage('Usuário ou senha inválidos');
            setTimeout(()=>{
                setMessage(null);
            setDisplay('none');
        },5000);
        await AsyncStorage.clear();
    }else{
        await AsyncStorage.setItem('userData', JSON.stringify(json));
        navigation.navigate('Home2');
    }
}

    return(
        <View style={[css.container, css.darkbg]}>
                <View style={css.login__logo}>
                    <Image style={css.login__logomarca} source={require('../assets/img/logomarca.png')} />
                </View>

                <View style={css.login__form}>
                    {message &&(
                        <Text style={css.login__msg}>{message}</Text>
                    )}
            
               
            <TextInput
                            style={css.login__input}
                            placeholder="Email:"
                            placeholderTextColor="#808080"
                            onChangeText={(text)=>setEmail(text)}
                    />
                    <TextInput
                            style={css.login__input}
                            placeholder="Senha:"
                            placeholderTextColor="#808080"
                            secureTextEntry={true}
                            onChangeText={(text)=>setPassword(text)}
                    />
                    <TouchableOpacity onPress={sendForm} style={css.login__button}>
                        <Text style={css.login__buttonText}>Entrar</Text>
                    </TouchableOpacity>
                    </View>

                
                    <TouchableOpacity
                            style={css.button1}
                            onPress={()=>navigation.navigate('Cadastro')}
                    >
                        <Text style={css.button__text0}>Cadastre-se</Text>
                    </TouchableOpacity>
           
           
            </View> 
    );
}