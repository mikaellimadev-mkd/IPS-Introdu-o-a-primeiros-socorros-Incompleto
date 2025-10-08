import React from 'react';
import {Text, View, Button,Image,Linking, TouchableOpacity  } from 'react-native';
import {css} from '../assets/css/Css';
import { StatusBar } from 'expo-status-bar';
import { ScrollView } from 'react-native-gesture-handler';
import Fab from '../views/Fab';

export default function Hm({navigation}) {

    const handlePressSa = () => {
        Linking.openURL('tel:192')
    }
    function linkExternal(){
      Linking.openURL('https://play.google.com/store/apps/details?id=com.mercadolibre');
    }


    return (
        <View style={css.container3}>
            <ScrollView
               showsVerticalScrollIndicator={false}
            >
                <TouchableOpacity onPress={linkExternal}  >
            <Image source={require('../assets/img/ML.gif')} style={css.anun}/>
              <StatusBar style="auto" />
           </TouchableOpacity>

            <Text style={css.title}>O que se deve fazer em caso de hemorragia?</Text>

            <Text style={css.text}>


             <Text>No caso de hemorragias externas é importante evitar a saída excessiva de sangue e, para isso, é recomendado que seja feito o garrote ou torniquete e, 
                quando não é possível, colocar um pano limpo em cima da lesão e realizar pressão até que a assistência médica chegue no local. Já no caso das hemorragias 
                internas, é importante que os primeiros socorros sejam feitos rapidamente para evitar o agravamento do quadro clínico da pessoa. As hemorragias podem ser 
                causadas por diversos fatores que devem ser identificados posteriormente, mas é vital que seja controlada para garantir o bem-estar imediato da vítima até 
                chegar socorro médico profissional de emergência.</Text>

                </Text>

                 <View style={css.image}>
           <Image 
                source={require('../assets/img/hmimg.png')} style = {{ alignSelf: 'center',width: 320, height: 330 }}/>
           </View>
           <Text style={css.text}>
             
             <Text style={css.negrito}>Primeiros socorros para hemorragia{'\n'} {'\n'}</Text>

             <Text style={css.negrito}>1. Hemorragia interna {'\n'} {'\n'}</Text>
             <Text>No caso de hemorragia interna, em que não se vê o sangue, mas há alguns sintomas sugestivos, como sede, pulso progressivamente mais rápido e fraco e 
                alterações da consciência, é recomendado:{'\n'} {'\n'}
                   1. Verificar o estado de consciência da pessoa, acalmá-la e mantê-la acordada;{'\n'} {'\n'}
                   2. Desapertar a roupa da pessoa;{'\n'} {'\n'}
                   3. Deixar a vítima aquecida, uma vez que é normal que em caso de hemorragia interna haja sensação de frio e tremores;{'\n'} {'\n'}
                   4. Colocar a pessoa em posição lateral de segurança.{'\n'} {'\n'}
                   Após essas atitudes, é recomendado ligar para a assistência médica e permanecer ao lado da pessoa até que seja socorrida. Além disso, é recomendado 
                   não dar comidas ou bebidas para a vítima, pois ela pode engasgar ou vomitar, por exemplo.{'\n'} {'\n'}</Text>
                   <Text style={css.negrito}>2. Hemorragia externa{'\n'} {'\n'}</Text>
             <Text>Nesses casos, é importante identificar o local da hemorragia, colocar luvas, acionar a assistência médica e iniciar o procedimento de primeiros socorros:{'\n'} {'\n'}
                 1. Deitar a pessoa e colocar uma compressa esterilizada ou um pano lavado no local da hemorragia, exercendo uma pressão;{'\n'} {'\n'}
                 2. Caso o pano fique muito cheio de sangue, é recomendado que sejam colocados mais panos e não retirar os primeiros;{'\n'} {'\n'}
                 3. Fazer pressão no ferimento por pelo menos 10 minutos.{'\n'} {'\n'}
                 É indicado que seja feito, também, um garrote que tem como objetivo diminuir o fluxo de sangue para a região do ferimento, diminuindo a hemorragia. O garrote pode ser de borracha ou feito de forma improvisada com um pano, por exemplo, devendo ser amarrado alguns centímetros acima da lesão.
                 Além disso, se a lesão estiver localizada no braço ou na perna, recomenda-se manter o membro elevado para diminuir a saída de sangue. Caso esteja localizada no abdômen e não seja possível fazer o garrote, recomenda-se colocar um pano limpo na lesão e realizar pressão.
                 É importante que não se retire o objeto que pode estar encravado no local da hemorragia, além de não ser recomendado lavar a ferida ou dar algo para a pessoa comer ou beber.</Text>
                   
           </Text>

           <Text  style={css.link}>{'\n'} {'\n'}{'\n'} {'\n'}Revisão clínica por: Manuel Reis Enfermeiro{'\n'}
           https://www.tuasaude.com/primeiros-socorros-para-hemorragia/{'\n'} {'\n'}{'\n'} {'\n'}</Text>

            </ScrollView>
            <Fab/>
        </View>
    );
    
}