import React from 'react';
import {Text, View, Button,Image,Linking, TouchableOpacity  } from 'react-native';
import {css} from '../assets/css/Css';
import { StatusBar } from 'expo-status-bar';
import { ScrollView } from 'react-native-gesture-handler';
import Fab from '../views/Fab';

export default function Ce2({navigation}) {

    const handlePressSa = () => {
        Linking.openURL('tel:192')
    }
    function linkExternal(){
      Linking.openURL('https://play.google.com/store/apps/details?id=com.shopee.br');
    }


    return (
        <View style={css.container3}>
            <ScrollView
               showsVerticalScrollIndicator={false}
            >
                <TouchableOpacity onPress={linkExternal}  >
            <Image source={require('../assets/img/SP.gif')} style={css.anun}/>
              <StatusBar style="auto" />
           </TouchableOpacity>

            <Text style={css.title}>O que se deve fazer em caso de choque elétrico?{'\n'}</Text>

            <View style={css.image}>
           <Image 
                source={require('../assets/img/ceimg.png')} />
           </View>

            <Text style={css.text}>

             <Text>{'\n'}Em caso de choque elétrico, é importante que os primeiros socorros sejam iniciados o mais rápido 
                possível para evitar que a corrente elétrica cause muitos danos no organismo e cause complicações graves, 
                como queimaduras, alterações cardíacas e problemas neurológicos.

                 Assim, é indicado que a fonte de energia seja cortada e que a pessoa que sofreu o choque seja afastada da 
                 fonte de energia. Em seguida, deve-se acionar a ambulância e verificar se a pessoa está consciente ou não, 
                 devendo iniciar a massagem cardíaca e a respiração boca a boca, caso não esteja respirando.

                 Saber o que fazer em caso de choque elétrico é muito importante pois, além de ajudar a evitar consequências 
                 para a vítima, também ajuda a proteger a pessoa que faz o salvamento contra os perigos da energia elétrica.{'\n'} {'\n'}</Text>
             <Text style={css.negrito}> Os primeiros socorros em caso de choque elétrico são: {'\n'} {'\n'}</Text>
             
             <Text style={css.negrito}> 1. Corte ou desligue a fonte de energia, mas não toque na vítima{'\n'} {'\n'}</Text>
             <Text> Afaste a pessoa da fonte elétrica que estava provocando o choque, usando materiais não condutores e
                 secos como a madeira, o plástico, panos grossos ou borracha;{'\n'} {'\n'}</Text>
             <Text style={css.negrito}> 2. Chame uma ambulância, ligando para o 📞192;</Text>

             </Text>
             
    <Text style={css.text}>

             <Text style={css.negrito}> {'\n'}  Principais complicações do choque elétrico{'\n'} {'\n'}</Text>


             <Text style={css.negrito}>  1. Queimaduras {'\n'} {'\n'}</Text>
             <Text> A maior parte dos acidentes com choques elétricos apenas provocam pequenas queimaduras na pele do 
                local do choque, porém, quando a voltagem é muito grande, o excesso de eletricidade pode afetar os 
                órgãos internos.

                Quando a eletricidade consegue chegar até aos órgãos internos pode provocar graves problemas no seu funcionamento e, 
                por isso, a pessoa pode necessitar fazer tratamento para insuficiência renal, cardíaca ou de outro órgão afetado, 
                por exemplo.{'\n'} {'\n'}  </Text>
             <Text style={css.negrito}> 2. Problemas cardíacos{'\n'} {'\n'}</Text>
             <Text> Quando uma pequena corrente elétrica atravessa o peito e consegue chegar até ao coração pode provocar uma fibrilhação 
                auricular, que é um tipo de arritmia cardíaca que deve ser tratada no hospital para evitar colocar em risco a vida da vítima.

                 Já quando a corrente elétrica é muito elevada, como no caso de choques em postes de alta tensão, a corrente é tão elevada que 
                 interfere com a atividade elétrica do coração e para o músculo, provocando uma parada cardíaca que pode resultar em morte. {'\n'} {'\n'}</Text>
             <Text style={css.negrito}> 3. Lesões neurológicas{'\n'} {'\n'}</Text>
             <Text> Todas as correntes elétricas podem afetar os nervos de alguma forma, por isso, quando existem choques repetidos ou muito 
                fortes, a estrutura dos nervos pode ficar afetada, resultando em neuropatia. A neuropatia pode provocar sintomas como dor ou 
                dormência nas pernas e braços, dificuldade para mexer os músculos ou tonturas frequentes, por exemplo. {'\n'} {'\n'}</Text>
           

           </Text>
           <Text  style={css.link}>{'\n'} {'\n'}{'\n'} {'\n'}Revisão clínica por: Manuel Reis Enfermeiro{'\n'}
           https://www.tuasaude.com/convulsao/ {'\n'} {'\n'}{'\n'} {'\n'}</Text>

            </ScrollView>
            <Fab />
        </View>
    );
    
}