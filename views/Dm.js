import React from 'react';
import {Text, View, Button,Image,Linking, TouchableOpacity  } from 'react-native';
import {css} from '../assets/css/Css';
import { StatusBar } from 'expo-status-bar';
import { ScrollView } from 'react-native-gesture-handler';
import Fab from '../views/Fab';

export default function Dm({navigation}) {

    const handlePressSa = () => {
        Linking.openURL('tel:192')
    }



    return (
        <View style={css.container3}>
            <ScrollView
               showsVerticalScrollIndicator={false}
            >
            <Text style={css.title}>O que se deve fazer em caso de desmaio?{'\n'}</Text>

            <View style={css.image}>
                 <Image 
                    source={require('../assets/img/dmimg.png')}/>
                   </View>

            <Text style={css.text}>

             <Text> Quando uma pessoa desmaia deve-se observar se está respirando e se apresenta pulso e, caso não respire, deve-se pedir ajuda médica, 
                ligando imediatamente para o 📞192, e iniciar a massagem cardíaca.</Text>  
                </Text>        
                
                <Text style={css.text}>
                <Text>No entanto, quando alguém desmaia, mas está respirando, os primeiros 
                socorros são:{'\n'} {'\n'}
            1. Deitar a pessoa no chão, de barriga para cima, e colocar as pernas mais altas que o corpo e a cabeça, cerca de 30 a 40 centímetros do chão;{'\n'} {'\n'}
            2. Afrouxar as roupas e abrir os botões para facilitar a respiração;{'\n'} {'\n'}
            3. Ir comunicando com a pessoa, mesmo que ela não responda, referindo que está ali para ajudá-la;{'\n'} {'\n'}
            4. Observar possíveis lesões causadas pela queda e se estiver sangrando, parar a hemorragia;{'\n'} {'\n'}
            5. Depois de recuperar do desmaio, pode ser dado 1 saqueta de açúcar, de 5g, diretamente na boca, por baixo da língua. {'\n'} {'\n'}
            Se a pessoa demorar mais de 1 minuto para acordar, é recomendado chamar uma ambulância através do número 192 e verificar novamente se está 
            respirando, iniciando a massagem cardíaca, caso não esteja. Quando se recuperar a consciência, sendo capaz de ouvir e falar, deve-se ficar 
            pelo menos 10 minutos sentado, antes de voltar a andar, pois pode ocorrer um novo desmaio. {'\n'} {'\n'}</Text>
             <Text style={css.negrito}>O que não fazer em caso de desmaio {'\n'} {'\n'}</Text>
             <Text>•   Não dar água nem comida pois pode provocar asfixia;{'\n'} {'\n'}
                   •   Não oferecer cloro, álcool ou qualquer produto com cheiro forte para respirar;{'\n'} {'\n'}
                   •   Não sacudir a vítima, pois pode ter ocorrido alguma fratura e piorar a situação.{'\n'} {'\n'}
             Em caso de dúvida, o melhor a fazer é esperar apenas pela ajuda médica, desde que a pessoa não esteja em perigo e esteja respirando. {'\n'} {'\n'}</Text>
          
           <Text style={css.negrito}>O que fazer se sentir que vai desmaiar? {'\n'} {'\n'}</Text>
             <Text>Se existirem sintomas de que se vai desmaiar, como palidez, tonturas e visão embaçada, é recomendado sentar e manter a cabeça 
                entre os joelhos ou deitar-se no chão, de barriga para cima, e colocar as pernas mais altas que o corpo e a cabeça, pois além de evitar 
                uma possível queda, também facilita a circulação de sangue para o cérebro. Deve-se ainda tentar respirar calmamente e procurar perceber 
                o motivo da sensação de desmaio, evitando, se possível o fator que provocou o desmaio, como medo ou calor, por exemplo e, só se deve levantar 
                10 minutos depois e apenas se já não existirem sintomas.{'\n'} {'\n'}</Text>
             <Text style={css.negrito}>Quando ir ao médico? {'\n'} {'\n'}</Text>
             <Text>Após o desmaio, e caso não tenha sido necessário chamar ajuda médica, é recomendado ir ao hospital se:{'\n'} {'\n'}

                    •   O desmaio voltar a acontecer durante a semana seguinte;{'\n'} {'\n'}
                    •   É o primeiro caso de desmaio;{'\n'} {'\n'}
                    •   Apresentar sinais de hemorragia interna, como fezes negras ou sangue na urina, por exemplo;{'\n'} {'\n'}
                    •   Surgir sintomas como falta de ar, vômito excessivo ou problemas de fala, após acordar.{'\n'} {'\n'}
                    Estes podem ser sintomas de um problema de saúde grave, como doenças cardíacas, neurológicas ou hemorragia 
                    interna, por exemplo, sendo, por isso, muito importante que o indivíduo vá ao hospital nestes casos. {'\n'} {'\n'}</Text>
           
                    </Text>

                    <Text  style={css.link}>{'\n'} {'\n'}{'\n'} {'\n'}Revisão clínica por: Manuel Reis Enfermeiro{'\n'}
                    https://www.tuasaude.com/o-que-fazer-em-caso-de-desmaio/{'\n'} {'\n'}{'\n'} {'\n'}</Text>
            </ScrollView>
            <Fab/>
        </View>
    );
    
}