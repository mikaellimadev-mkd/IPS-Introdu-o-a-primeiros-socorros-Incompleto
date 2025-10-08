import React from 'react';
import {Text, View, Image,Linking, TouchableOpacity } from 'react-native';
import {css} from '../assets/css/Css';
import { StatusBar } from 'expo-status-bar';
import { ScrollView } from 'react-native-gesture-handler';

export default function Home2({navigation}) {

    function linkExternal(){
        Linking.openURL('https://play.google.com/store/apps/details?id=com.luizalabs.mlapp');
      }

    return (
        <View>
            <ScrollView>
        <View style={css.container2}>

        <TouchableOpacity onPress={linkExternal}  >
            <Image source={require('../assets/img/MAL.gif')} style={css.anun}/>
              <StatusBar style="auto" />
           </TouchableOpacity>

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
                <Text style={css.tituloIcon} >Choque{'\n'}Elétrico</Text>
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

            <TouchableOpacity style={css.button__home}  onPress={() => navigation.navigate('Pc')}>
                <Image source={require('../assets/img/pc1.png')} style = {{ width: 115, height: 115 }}/>
                <Text style={css.tituloIcon} >Parada{'\n'}Cardiaca</Text>
            </TouchableOpacity>

            <TouchableOpacity style={css.button__home2}  onPress={() => navigation.navigate('Avc')}>
                <Image source={require('../assets/img/avc1.png')} style = {{ width: 115, height: 115 }}/>
                <Text style={css.tituloIcon} >AVC</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={css.button__home}  onPress={() => navigation.navigate('Hm')}>
                <Image source={require('../assets/img/hm1.png')} style = {{ width: 115, height: 115 }}/>
                <Text style={css.tituloIcon} >Hemorragia</Text>
            </TouchableOpacity>

            <TouchableOpacity style={css.button__home2}  onPress={() => navigation.navigate('Sn')}>
                <Image source={require('../assets/img/sn1.png')} style = {{ width: 115, height: 115 }}/>
                <Text style={css.tituloIcon} >Sangramento{'\n'}Nasal</Text>
            </TouchableOpacity>

            <View style={css.agrade}>
            <Text style={css.tituloIcon}>{'\n'} {'\n'}{'\n'} {'\n'}Espero ter te ajudado!{'\n'} {'\n'}{'\n'} {'\n'}</Text>
            </View>
        </View>
        </ScrollView>
        </View>
    );
}