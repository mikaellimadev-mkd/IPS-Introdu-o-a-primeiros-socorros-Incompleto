import React from 'react';
import {Text, View, Image,Linking, TouchableOpacity} from 'react-native';
import {css} from '../assets/css/Css';
import { StatusBar } from 'expo-status-bar';
import { ScrollView } from 'react-native-gesture-handler';


export default function Home({navigation}) {


    return (
        <View>
            <ScrollView>
        <View style={css.container2}>

            <TouchableOpacity style={css.button__home} onPress={() => navigation.navigate('Am')}>
                <Image source={require('../assets/img/am1.png')}  style = {{ width: 115, height: 115 }}/>
                <Text style={css.tituloIcon} >Afogamento</Text>
            </TouchableOpacity>

            <TouchableOpacity style={css.button__home2}  onPress={() => navigation.navigate('Ft')}>
                <Image source={require('../assets/img/ft1.png')} style = {{ width: 115, height: 115 }}/>
                <Text style={css.tituloIcon} >Fratura</Text>
            </TouchableOpacity>

            <TouchableOpacity style={css.button__home}  onPress={() => navigation.navigate('Qm')}>
                <Image source={require('../assets/img/qm1.png')}style = {{ width: 115, height: 115 }}/>
                <Text style={css.tituloIcon} >Queimadura</Text>
            </TouchableOpacity>

            <TouchableOpacity style={css.button__home2}  onPress={() => navigation.navigate('Cv')}>
                <Image source={require('../assets/img/cv1.png')}style = {{ width: 115, height: 115 }}/>
                <Text style={css.tituloIcon} >Convulsão</Text>
            </TouchableOpacity>

            <TouchableOpacity style={css.button__home}  onPress={() => navigation.navigate('Ce')}>
                <Image source={require('../assets/img/ce1.png')}style = {{ width: 115, height: 115 }}/>
                <Text style={css.tituloIcon} >Choque Elétrico</Text>
            </TouchableOpacity>

            <TouchableOpacity style={css.button__home2}  onPress={() => navigation.navigate('Ax')}>
                <Image source={require('../assets/img/ax1.png')}style = {{ width: 115, height: 115 }}/>
                <Text style={css.tituloIcon} >Asfixia</Text>
            </TouchableOpacity>

            <TouchableOpacity style={css.button__home}  onPress={() => navigation.navigate('Dm')}>
                <Image source={require('../assets/img/dm1.png')}style = {{ width: 115, height: 115 }}/>
                <Text style={css.tituloIcon} >Desmaio</Text>
            </TouchableOpacity>

            <TouchableOpacity style={css.button__home2}  onPress={() => navigation.navigate('Ix')}>
                <Image source={require('../assets/img/ix1.png')}style = {{ width: 115, height: 115 }}/>
                <Text style={css.tituloIcon} >Intoxicação</Text>
            </TouchableOpacity>
            <View>
            <TouchableOpacity style={css.button__HomeLogin}  onPress={() => navigation.navigate('Login')}>
                <Text style={css.tituloIcon}>Faça login para obter {'\n'} mais instruções</Text>
                <Image source={require('../assets/img/imglogin.png')}style = {{ width: 30, height: 30, marginLeft: 10, marginTop: 17, }}/>
            </TouchableOpacity>

            <Text>{'\n'} {'\n'}{'\n'} {'\n'}</Text>
            </View>
         
        </View>
        </ScrollView>
        </View>
    );
}