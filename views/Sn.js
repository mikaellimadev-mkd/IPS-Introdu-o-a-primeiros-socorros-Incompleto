import React from 'react';
import {Text, View, Button,Image,Linking, TouchableOpacity  } from 'react-native';
import {css} from '../assets/css/Css';
import { StatusBar } from 'expo-status-bar';
import { ScrollView } from 'react-native-gesture-handler';
import Fab from '../views/Fab';

export default function Sn({navigation}) {

    const handlePressSa = () => {
        Linking.openURL('tel:192')
    }
    function linkExternal(){
      Linking.openURL('https://play.google.com/store/apps/details?id=com.luizalabs.mlapp');
    }
    return (
        <View style={css.container3}>
            <ScrollView
               showsVerticalScrollIndicator={false}
            >
                <TouchableOpacity onPress={linkExternal}  >
            <Image source={require('../assets/img/MAL.gif')} style={css.anun}/>
              <StatusBar style="auto" />
           </TouchableOpacity>

            <Text style={css.title}>O que se deve fazer em caso de sangramento nasal?</Text>

            <Text style={css.text}>

             
             <Text>Para parar o sangramento do nariz deve-se fazer compressão na narina com um lenço ou aplicar gelo, respirar pela boca e manter a cabeça na posição 
                neutra ou ligeiramente inclinada para frente. No entanto, caso o sangramento não seja resolvido ao final de 30 minutos pode ser necessário ir no pronto 
                socorro para que o médico realize algum procedimento que controle a saída de sangue, como uma cauterização da veia, por exemplo.O sangramento do nariz, 
                cientificamente chamado de epistaxe, é a saída de sangue pelo nariz e, na maioria dos casos, não é uma situação grave, podendo ocorrer ao cutucar o nariz, 
                ao assoar o nariz com muita força ou após uma pancada no rosto, por exemplo. No entanto, quando o sangramento não para, acontece várias vezes durante o mês 
                ou é intenso, é importante que o médico seja consultado, pois pode ser indicativo de problemas mais graves, como alterações na coagulação do sangue e doenças 
                autoimunes.</Text>

                </Text>

                 <View style={css.image}>
                 <Image 
                    source={require('../assets/img/snimg.png')} style = {{ alignSelf: 'center',width: 320, height: 330 }} />
                 </View>
                <Text style={css.text}>

             <Text style={css.negrito}>Como parar o sangramento do nariz{'\n'} {'\n'}</Text>
             <Text>Para parar o sangramento nasal, deve-se começar por manter a calma e pegar em um lenço, devendo:{'\n'} {'\n'}
                1. Sentar e inclinar ligeiramente a cabeça para a frente;{'\n'} {'\n'}
                2. Apertar a narina que está sangrando durante pelo menos 10 minutos: pode-se empurrar com o dedo indicador a narina contra o septo ou apertar o nariz com o 
                polegar e indicador;{'\n'} {'\n'}
                3. Aliviar a pressão e verificar se parou de sangrar ao final de 10 minutos;{'\n'} {'\n'}
                4. Limpar o nariz e, se necessário a boca, com uma compressa ou pano molhado. Durante a limpeza do nariz não deve fazer força, podendo enrolar um lenço e limpar 
                apenas a entrada da narina.{'\n'} {'\n'}
                Além disso, se após a compressão continuar sangrando pelo nariz, deve-se aplicar gelo na narina que está a sangrar, embrulhando-o num pano ou compressa. A aplicação 
                de gelo ajuda a parar o sangramento, pois o frio leva os vasos sanguíneos a comprimirem, diminuindo a quantidade de sangue e, fazendo parar a hemorragia.{'\n'} {'\n'}</Text>
             <Text style={css.negrito}>O que não fazer quando está sangrando pelo nariz?{'\n'} {'\n'}</Text>
             <Text>•   Deitar a cabeça para trás nem deitar, pois a pressão das veias diminui e aumenta o sangramento;{'\n'} {'\n'}
             •   Introduzir cotonetes no nariz, pois pode fazer traumatismos;{'\n'} {'\n'}
             •   Pôr água quente no nariz;{'\n'} {'\n'}
             •   Assoar o nariz durante pelo menos 4 horas após o nariz sangrar.{'\n'} {'\n'}
                   Estas medidas não devem ser feitas, pois agrava o sangramento do nariz e, não ajuda na cicatrização.{'\n'} {'\n'}</Text>
             <Text style={css.negrito}>Quando ir ao médico?{'\n'} {'\n'}</Text>
             <Text>É recomendado ir no pronto-socorro ou consultar o médico quando:
             •   O sangramento não para ao final de 20-30 minutos;
             •   Ocorre sangramento pelo nariz acompanhado de dor de cabeça e tontura;
             •   Ocorre sangramento pelo nariz ao mesmo tempo que sangramento nos olhos e ouvidos;
             •   Ocorre sangramento após acidente de viação;
             •   Usa anticoagulantes, como Varfarina ou Aspirina.
                 Geralmente, o sangramento pelo nariz não é uma situação grave e, raramente pode levar a problemas mais sérios. No entanto, nestes casos, deve-se chamar uma ambulância, 
                 ligando o 📞192, ou ir imediatamente ao pronto-socorro.</Text>
           </Text>

    <Text  style={css.link}>{'\n'} {'\n'}{'\n'} {'\n'}{'\n'} {'\n'}Revisão clínica por: Manuel Reis Enfermeiro{'\n'}
            https://www.tuasaude.com/primeiros-socorros-para-nariz-sangrando/{'\n'} {'\n'}{'\n'} {'\n'}</Text>

            </ScrollView>
            <Fab/>
        </View>
    );
    
}