import React from 'react';
import {Text, View, Button,Image,Linking, TouchableOpacity  } from 'react-native';
import {css} from '../assets/css/Css';
import { StatusBar } from 'expo-status-bar';
import { ScrollView } from 'react-native-gesture-handler';
import Fab from '../views/Fab';

export default function Qm2({navigation}) {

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
            <Image source={require('../assets/img/NU.gif')} style={css.anun}/>
              <StatusBar style="auto" />
           </TouchableOpacity>

           <Text style={css.title}>O que se deve fazer em caso de Queimadura?</Text>

            <Text style={css.text}>

             <Text>  Na maioria das queimaduras, o passo mais importante é esfriar rapidamente a pele para que as camadas 
                mais profundas não continuem queimando e provocando lesões.

                 No entanto, dependendo do grau da queimadura, os cuidados podem ser diferentes, especialmente nas de 3º grau 
                 que devem ser avaliadas o mais rápido possível por um médico para evitar complicações graves como destruição 
                 de nervos ou músculos.{'\n'} {'\n'}</Text>
             <Text style={css.negrito}> O que fazer na queimadura de 1º grau? {'\n'} {'\n'}</Text>
             <Text> A queimadura de primeiro grau afeta apenas a camada superficial da pele causando sinais como dor e vermelhidão 
                na região. Nestes casos é recomendado que: </Text>
           </Text>

           
           <View style={css.image}>
           <Image 
                source={require('../assets/img/qmimg.png')} />
           </View>

           <Text style={css.text}>

               <Text>1. Coloque a região queimada debaixo de água fria por, pelo menos, 15 minutos;{'\n'} {'\n'}
                     2. Mantenha um pano limpo e umedecido em água fria na região durante as primeiras 24 horas, trocando sempre que a água aquecer;{'\n'} {'\n'}
                     3. Não aplique qualquer produto como óleo ou manteiga na queimadura;{'\n'} {'\n'}
                     4. Passe uma pomada hidratante ou cicatrizante para queimaduras, como Nebacetin ou Unguento.{'\n'} {'\n'}
                
                 Este tipo de queimadura é mais comum quando se fica muito tempo ao sol ou quando se segura um objeto muito quente. 
                 Geralmente a dor desaparece ao fim de 2 ou 3 dias, mas a queimadura pode demorar até 2 semanas para cicatrizar, mesmo com o uso de pomadas.

                Geralmente, a queimadura de 1º grau não deixa qualquer tipo de cicatriz na pele e raramente apresenta complicações</Text>
                </Text>
                

                <Text style={css.text}>

             <Text style={css.negrito}> O que fazer na queimadura de 2º grau?{'\n'} {'\n'}</Text>
             <Text> A queimadura de 2º grau afeta as camadas intermédias da pele e, por isso, além da vermelhidão e da dor no local, podem surgir 
                outros sintomas como bolhas ou inchaço do local. Neste tipo de queimadura é aconselhado que:</Text>
            </Text>

            <View style={css.image}>
           <Image 
                source={require('../assets/img/qmimg2.png')} />
           </View>

           <Text style={css.text}>

             <Text> 1. Coloque o local afetado debaixo de água corrente fria por, pelo menos, 15 minutos;{'\n'} {'\n'}
                    2. Lave cuidadosamente a queimadura com água fria e sabão de pH neutro, evitando esfregar com muita força;{'\n'} {'\n'}
                    3. Cubra a região com uma gaze molhada durante as primeiras 48 horas, trocando sempre que necessário;{'\n'} {'\n'}
                    4. Não fure as bolhas e não aplique qualquer produto no local, para evitar o risco de infecção;{'\n'} {'\n'}
                    5. Procure ajuda médica se a bolha for muito grande.{'\n'} {'\n'}
                    Esta queimadura é mais frequente quando o calor está mais tempo em contato com a pele, como acontece quando se 
                    derrama água quente sobre a roupa, por exemplo. 

                    Na maioria dos casos, a dor melhora ao fim de 3 dias, mas a queimadura pode demorar até 3 semanas para desaparecer. 
                    Embora as queimaduras de 2º grau raramente deixem cicatrizes, a pele pode ficar mais clara no local.
                    </Text>
           </Text>


           <Text style={css.text}>

             <Text style={css.negrito}> O que fazer na queimadura de 3º grau? {'\n'} {'\n'}</Text>
             <Text> A queimadura de 3º grau é uma situação grave que pode colocar a vida em risco, uma vez que as camadas mais profundas 
                da pele estão sendo afetadas. Por isso neste caso é recomendado que:</Text>
           </Text>

           <View style={css.image}>
           <Image 
                source={require('../assets/img/qmimg3.png')} />
           </View>


           <Text style={css.text}>

             <Text> 1. Chame imediatamente uma ambulância, ligando para o 📞192 ou leve a pessoa rapidamente para o hospital;</Text>
             </Text>

                
              <Text style={css.text}>
                <Text>
                    2. Coloque cuidadosamente uma gaze esterilizada ou um pano limpo sobre a região afetada, até a chegada da ajuda médica;{'\n'} {'\n'}
                    3. Não coloque nenhum tipo de produto na região afetada.{'\n'} {'\n'}
                    Em alguns casos, a queimadura de 3º grau pode ser tão grave que provoca falha em vários órgãos. Nestes casos, caso a vítima 
                    desmaie e deixe de respirar deve-se iniciar a massa gem cardíaca.{'\n'} {'\n'}
                    Uma vez que todas as camadas de pele estão afetadas, os nervos, glândulas, músculos e até órgãos internos podem sofrer lesões graves. 
                    Neste tipo de queimadura pode não se sentir dor devido à destruição dos nervos, mas é necessária ajuda médica imediata para evitar complicações 
                    graves, assim como infecções.{'\n'} {'\n'}
                    </Text>
             <Text style={css.negrito}> Quando ir ao hospital? {'\n'} {'\n'}</Text>
             <Text> A maioria das queimaduras podem ser tratadas em casa, no entanto, é aconselhado ir ao hospital quando a queimadura é maior que o palmo da mão, 
                surgem muitas bolhas ou é uma queimadura de terceiro grau, que afeta as camadas mais profundas da pele.{'\n'} {'\n'}{'\n'} {'\n'}  </Text>
           </Text>

           <Text style={css.link}>Revisão clínica por: Manuel Reis Enfermeiro{'\n'}
           https://www.soma-ne.com.br/2017/06/primeiros-socorros-para-queimadura/ {'\n'} {'\n'}{'\n'} {'\n'}</Text>

            </ScrollView>
            <Fab/>
        </View>
    );
    
}