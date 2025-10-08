import React,{useState,useEffect} from 'react';
import config from "../config/config.json";
import {Image, Keyboard, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View} from "react-native";
import {css} from "../assets/css/Css";

export default function Cadastro({navigation}) {

    const [user,setUser]=useState(null);
    const [password,setPassword]=useState(null);
    const [email,setEmail]=useState(null);
    const [cpf,setCpf]=useState(null);
    const [message,setMessage]=useState(null);

    //Envia os dados do formulário para o backend
    async function registerUser()
{
    let reqs = await fetch(config.urlRootNode+'create',{
        method: 'POST',
        headers:{
            'Accept':'application/json',
            'Content-Type':'application/json'
        },
        body: JSON.stringify({
            nameUser: user,
            passwordUser: password,
            emailUser: email,
            cpfUser: cpf
        })
    });
    let ress=await reqs.json();
    setMessage(ress);
    if(ress){
       
        setTimeout(()=>{
            navigation.navigate('Login');
        },1000);
    }
}

    return (
        <TouchableWithoutFeedback onPress={()=>Keyboard.dismiss()}>
            <View style={css.container6}>

                

                <View style={css.footer0}>

                    

                <View style={css.login__logomarca}>
                <Image source={require('../assets/img/logomarca.png')} />
            </View>
             <View style={css.TextoCadastro}>
            {message &&(
                        <Text style={css.TextoCadastro1}>{message}</Text>
                    )}
             </View>

                    <TextInput
                            style={css.input0}
                            placeholder="Digite seu nome:"
                            placeholderTextColor="#808080"
                            onChangeText={(text)=>setUser(text)}
                    />



                    <TextInput
                            style={css.input0}
                            placeholder="Digite seu email:"
                            placeholderTextColor="#808080"
                            onChangeText={(text)=>setEmail(text)}
                    />

                    <TextInput
                            style={css.input0}
                            placeholder="Digite a senha:"
                            placeholderTextColor="#808080"
                            secureTextEntry={true}
                            onChangeText={(text)=>setPassword(text)}
                    />

                    <TouchableOpacity style={css.button0} onPress={registerUser}>
                        <Text style={css.login__buttonText}>Enviar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableWithoutFeedback>
    );
}