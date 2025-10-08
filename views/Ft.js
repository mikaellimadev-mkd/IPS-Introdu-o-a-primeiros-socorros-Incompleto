import React from 'react';
import {Text, View, Button,Image,Linking, TouchableOpacity  } from 'react-native';
import {css} from '../assets/css/Css';
import { StatusBar } from 'expo-status-bar';
import { ScrollView } from 'react-native-gesture-handler';
import Fab from '../views/Fab';

export default function Ft({navigation}) {

     const handlePressSa = () => {
          Linking.openURL('tel:192')
      }
      


    return (
        <View style={css.container3}>
            <ScrollView
               showsVerticalScrollIndicator={false}
            >
            <Text style={css.title}>O que se deve fazer em caso de fratura?</Text>

            <Text style={css.text}>

             <Text style={css.negrito}> 1. Manter o membro afetado em repouso {'\n'} {'\n'}</Text>
             <Text> Mantenha repouso en una posição natural e confortável;{'\n'} {'\n'}</Text>
             <Text style={css.negrito}> 2. Imobilizar as articulações que ficam acima e abaixo da lesão{'\n'} {'\n'}</Text>
             <Text> Com o uso de talas, como mostra as imagens. Não havendo talas disponíveis, é possível 
                improvisar com pedaços de papelão, revistas ou jornais dobrados ou pedaços de madeira, que 
                devem ser acolchoadas com panos limpos e amarrados ao redor da articulação;  </Text>
           </Text>

           <Text style={css.text}>

             <Text style={css.negrito}> 3. Em caso de fratura exposta {'\n'} {'\n'}</Text>
             <Text> A fratura exposta acontece quando existe uma ferida associada à fratura, 
                podendo ser possível observar o osso ou não. Nestes casos, há maior risco de 
                desenvolver uma infecção e, por isso, é muito importante saber o que fazer para 
                evitar esse tipo de complicações. 
                Primerio Chame uma ambulância, ligando para o 📞192. Em seguida deve-se cobrir o ferimento, de preferência com gaze esterilizada ou um pano limpo. </Text>
                </Text>

                <Text style={css.text}>
                <Text>
                Se houver um sangramento muito intenso, é necessário fazer compressão acima da região 
                fraturada para tentar impedir a saída do sangue. Tente imobilizar as articulações que se encontram 
                antes e depois da fratura, utilizando talas que podem ser improvisadas, com barras de metal ou de 
                madeira, que devem ser previamente almofadadas. {'\n'} {'\n'}</Text>
             <Text> No caso de o ferimento continuar sangrando muito, deve-se tentar fazer ligeira pressão, com um pano 
                limpo ou uma compressa na região à volta da ferida, evitando apertos ou compressões que dificultem a circulação do sangue.

                Além disso, é importante lembrar que nunca se deve tentar movimentar a vítima ou colocar o osso no lugar, pois, além da 
                dor intensa, pode ainda provocar lesões graves nos nervos ou que piorem o sangramento, por exemplo.  </Text>
           </Text>

           <View style={css.image}>
           <Image 
                source={require('../assets/img/ftimg.png')} />
           </View>

           <Text style={css.text}>

                  <Text style={css.negrito}> 4. Nunca tentar endireitar uma fratura ou colocar o osso no lugar; {'\n'} {'\n'}</Text>
                  <Text> Aguardar o auxílio médico. Caso não seja possível, recomenda-se levar a vítima para o pronto-socorro mais próximo.{'\n'} {'\n'}</Text>
                  <Text style={css.negrito}> Como imobilizar o membro afetado?{'\n'} {'\n'}</Text>
                  <Text> A imobilização do membro fraturado é muito importante para tentar evitar agravamento da fratura e garantir que os 
                    tecidos continuam sendo corretamente perfundidos com sangue. Assim, para fazer a imobilização deve-se:  </Text>
                  </Text>

                  <Text style={css.text}>

                   <Text style={css.negrito}> Na fratura fechada {'\n'} {'\n'}</Text>
                   <Text> A fratura fechada é aquela em que o osso quebrou, mas a pele está fechada, não permitindo observar o osso. 
                    Nestes casos, deve-se colocar uma tala de cada lado da fratura e passar uma ligadura desde o início até o fim das talas, 
                    como mostra a imagem. Idealmente, as talas devem passar acima e abaixo das articulações próximas ao local.</Text>
                   </Text>

                   <View style={css.image}>
           <Image 
                source={require('../assets/img/ftimg2.png')} />
           </View>

                   <Text style={css.text}>

                   <Text style={css.negrito}> Na fratura exposta {'\n'} {'\n'}</Text>
                   <Text> Na fratura exposta o osso está à mostra e, por isso, não se deve cobrir o local com a ligadura no momento de fazer a imobilização, 
                    já que além de poder piorar a dor também favorece a entrada de microrganismos para a ferida.

                    Nestes casos, deve-se passar uma tala por trás do local afetado e depois, com uma ligadura, atar acima e em baixo da fratura, deixando-a exposta.</Text>
                   </Text>

                   <View style={css.image}>
           <Image 
                source={require('../assets/img/ftimg3.png')} />
           </View>

           <Text style={css.text}>

                   <Text style={css.negrito}> Quando suspeitar de fratura? {'\n'} {'\n'}</Text>
                   <Text> Deve-se suspeitar de fratura sempre que ocorrer um impacto em algum membro, acompanhado de sintomas como: {'\n'} {'\n'}

                   • Dor intensa; {'\n'} {'\n'}
                   • Inchaço ou deformação; {'\n'} {'\n'}
                   • Formação de uma área arroxeada; {'\n'} {'\n'}
                   • Sons de crepitação ao movimentar ou incapacidade de movimentar o membro; {'\n'} {'\n'}
                   • Encurtamento do membro afetado. {'\n'} {'\n'}
                           Caso a fratura seja exposta, é possível visualizar o osso para fora da pele, sendo comum haver intenso sangramento. 
                           A confirmação da fratura é feita pelo médico após a avaliação física e realização de um raio x do afetado e, em seguida, 
                           o ortopedista poderá indicar o tratamento mais recomendado, que envolve o reposicionamento do osso, imobilização com talas 
                           e gessos ou, em alguns casos, a realização de cirurgia.{'\n'} {'\n'}{'\n'} {'\n'}</Text>
                   
                   </Text>
                   <Text style={css.link}>Revisão clínica por: Manuel Reis Enfermeiro{'\n'}
                   https://www.tuasaude.com/primeiro-socorros-em-fraturas/{'\n'} {'\n'}</Text>

            </ScrollView>
            <Fab/>
        </View>
    );
    
}