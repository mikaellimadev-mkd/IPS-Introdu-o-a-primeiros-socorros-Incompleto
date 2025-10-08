import React,{useState,useEffect} from 'react';
import {Text, View, Button,Image,Linking, TouchableOpacity, useCallback, ActivityIndicator, useWindowDimensions} from 'react-native';
import {css} from '../assets/css/Css';
import { ScrollView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import Fab from '../views/Fab';

export default function Cv({navigation}) {



    return (
        <View style={css.container3}>
            <ScrollView
               showsVerticalScrollIndicator={false}
            >
       

            <Text style={css.title}>O que se deve fazer em caso de convulção?</Text>


            <Text style={css.text}>

            <Text> {'\n'} {'\n'}As convulsões, ou crises convulsivas, acontecem devido a descargas elétricas anormais 
                   no cérebro, que levam à contração involuntária de vários músculos do corpo. Normalmente, 
                   as crises convulsivas duram apenas alguns segundos, mas também podem se estender por 2 a 
                   5 minutos e acontecer várias vezes seguidas.{'\n'} 

                   Durante uma crise de convulsão é aconselhado que:{'\n'} {'\n'}</Text>
                   </Text>
                   <View style={css.image}>
           <Image 
                source={require('../assets/img/cvimg2.png')} />
           </View>

             <Text style={css.text}>
             <Text style={css.negrito}>{'\n'} {'\n'} 1. Deite a pessoa no chão {'\n'} {'\n'}</Text>
             <Text>Para evitar uma queda durante a crise convulsiva;{'\n'} {'\n'}</Text>
             <Text style={css.negrito}> 2. Coloque a pessoa deitada de lado {'\n'} {'\n'}</Text>
             <Text>Para evitar que possa se engasgar com a própria língua ou com vômito; {'\n'} {'\n'} </Text>
             <Text style={css.negrito}> 3. Dê espaço para a pessoa {'\n'} {'\n'}</Text>
             <Text>Afastando objetos que estejam próximos e que possam causar lesões, como mesas ou cadeiras; {'\n'} {'\n'} </Text>
             <Text style={css.negrito}> 4. Desaperte roupas apertadas {'\n'} {'\n'}</Text>
             <Text>Se possível, principalmente em volta do pescoço, como camisas ou gravatas {'\n'} {'\n'} </Text>
             <Text style={css.negrito}> 5. Mantenha a calma {'\n'} {'\n'}</Text>
             <Text>Espere que a crise passe.{'\n'} {'\n'}  </Text>
             <Text style={css.negrito}> 6. Desaperte roupas apertadas {'\n'} {'\n'}</Text>
             <Text>Se possível, principalmente em volta do pescoço, como camisas ou gravatas {'\n'}{'\n'}  </Text>
             </Text>
             <View style={css.image}>
           <Image 
                source={require('../assets/img/cvimg.png')} />
           </View>
             
             
           <Text style={css.text}>
             <Text style={css.negrito}>{'\n'}{'\n'}  Principais causas de convulsão {'\n'}{'\n'} {'\n'}</Text>
             <Text style={css.negrito}> 1. Febre alta {'\n'} {'\n'}</Text>
             <Text>A febre alta pode causar convulsão em algumas pessoas, sendo mais comum em crianças entre 6 meses 
                e 5 anos de idade. Além disso, o risco de convulsão causada pela febre é maior em crianças com 
                histórico familiar de convulsões devido à febre. </Text>
                <Text style={css.negrito}>{'\n'} {'\n'} 2. Epilepsia {'\n'} {'\n'}</Text>
             <Text>A epilepsia é uma doença que afeta o funcionamento dos neurônios, aumentando o risco de convulsão. 
                Geralmente, a epilepsia é causada por alterações genéticas, mas também pode ocorrer devido a malformações 
                do cérebro e doenças do metabolismo, por exemplo.{'\n'} {'\n'}  </Text> 
                <Text style={css.negrito}>3. Infecções {'\n'} {'\n'}</Text>
              <Text>Infecções, principalmente aquelas que afetam o sistema nervoso, como meningite e encefalite, podem 
                afetar o funcionamento do cérebro e causar convulsões.{'\n'} {'\n'}  </Text> 
              <Text style={css.negrito}>4. Hipoglicemia {'\n'} {'\n'}</Text>
             <Text>A hipoglicemia normalmente causa sintomas como ansiedade, tremores e suor intenso, no entanto, quando
                 é grave, pode provocar convulsão, confusão e até coma. {'\n'} {'\n'} </Text>
                 <Text style={css.negrito}>5. Abstinência de substâncias {'\n'} {'\n'}</Text>
             <Text> Alguns medicamentos, como barbitúricos e benzodiazepínicos quando utilizados por longos períodos, 
                podem causar convulsões quando seu uso é interrompido. Além disso, a abstinência em caso de uso de drogas 
                ilícitas e alcoolismo também pode causar convulsões quando o consumo é interrompido.{'\n'} {'\n'} </Text>
                 <Text style={css.negrito}>6. Efeitos colaterais de medicamentos {'\n'} {'\n'}</Text>
             <Text> Alguns medicamentos, como antidepressivos e anti-histamínicos, quando utilizados sem indicação médica 
                e em doses acima das recomendadas podem causar convulsão.  {'\n'} {'\n'} </Text>
                 <Text style={css.negrito}>7. Traumatismo craniano{'\n'} {'\n'}</Text>
             <Text> Pancadas na cabeça, dependendo da sua intensidade, podem causar traumatismo craniano e afetar o 
                funcionamento normal do cérebro, provocando uma convulsão. Além disso, dependendo da gravidade, a convulsão 
                pode ocorrer até semanas após o trauma.   {'\n'} {'\n'} </Text>
                 <Text style={css.negrito}>8. Tumores cerebrais {'\n'} {'\n'}</Text>
             <Text> Tumores no cérebro também podem causar convulsões em alguns casos. No entanto, é comum que existam outros 
                sintomas como dor de cabeça, náusea e vômitos. </Text>

                <Text style={css.negrito}>{'\n'} {'\n'}{'\n'}{'\n'}  Tipos de convulsão{'\n'}{'\n'} {'\n'}</Text>
                <Text> Os principais sintomas de convulsão incluem:{'\n'}{'\n'}

                     •   Queda repentina com perda de consciência;{'\n'}
                     •   Contração e rigidez dos músculos do corpo; {'\n'}
                     •   Espasmos musculares involuntários; {'\n'}
                     •   Perda de controle da bexiga e do intestino; {'\n'}
                     •   Confusão ou sonolência após os tremores. {'\n'} </Text>

                <Text style={css.negrito}>{'\n'}{'\n'}{'\n'}  Tipos de convulsão{'\n'}{'\n'} {'\n'}</Text>
             <Text style={css.negrito}> 1. Convulsões focais:{'\n'} {'\n'}</Text>
             <Text> Apenas um hemisfério do cérebro é atingido e a pessoa pode não perder a consciência; {'\n'} {'\n'}</Text>
                <Text style={css.negrito}> 2. Convulsões generalizadas:{'\n'} {'\n'}</Text>
             <Text>  Os dois lados do cérebro são afetados e normalmente acontece perda de consciência. </Text>

             <Text>Além dessa classificação, as convulsões também podem ser classificadas de acordo 
             com os sintomas e duração do episódio convulsivo: {'\n'} {'\n'} </Text>
             <Text style={css.negrito}> 1. Tônico-clônica generalizada: {'\n'} {'\n'}</Text>
             <Text>É o tipo de convulsão mais comum e é caracterizada por rigidez muscular, que é seguida por contrações
                 musculares involuntárias, além de salivação excessiva e emissão de sons; {'\n'} {'\n'}  </Text>
             <Text style={css.negrito}>2. Ausência:{'\n'} {'\n'}</Text>
             <Text>É mais frequente em crianças e é caracterizada pela perda transitória de contato com o mundo, em que a 
                pessoa fica com olhar vago e fixo por alguns segundos, voltando à atividade normalmente como se nada tivesse 
                acontecido;  {'\n'} {'\n'} </Text>
             <Text style={css.negrito}>3. Focal perceptiva:{'\n'} {'\n'}</Text>
             <Text>É um tipo de convulsão focal em que a pessoa não perde a consciência e pode experimentar movimentos
                 e sensações, como cheiros, sabores e sentimentos;  {'\n'} {'\n'} </Text>
             <Text style={css.negrito}>4. Focal disperceptiva: {'\n'} {'\n'}</Text>
             <Text>A pessoa geralmente sente-se confusa ou tonta e não é capaz de responder a algumas questões; {'\n'} {'\n'}  </Text>
             <Text style={css.negrito}>5. Atônica:{'\n'} {'\n'}</Text>
             <Text>A pessoa perde o tônus muscular, desmaia e perde completamente a consciência. Esse tipo de 
                convulsão pode acontecer várias vezes ao dia e durar segundos. </Text>
                <Text>{'\n'} {'\n'}{'\n'}É importante estar atento aos episódios convulsivos, principalmente à 
                convulsão de ausência, pois como é muito discreta, pode passar despercebida e atrasar o diagnóstico e o 
                tratamento. {'\n'} {'\n'}{'\n'} </Text>

           </Text>

          
                     
                    <Text  style={css.link}>{'\n'} {'\n'}{'\n'} {'\n'}Revisão clínica por: Manuel Reis Enfermeiro{'\n'}
                    https://www.tuasaude.com/convulsao/ {'\n'} {'\n'}{'\n'} {'\n'}</Text>
           

            </ScrollView>
            <Fab />
        </View>
    );
    
}