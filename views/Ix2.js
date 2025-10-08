import React from 'react';
import {Text, View, Button,Image,Linking, TouchableOpacity  } from 'react-native';
import {css} from '../assets/css/Css';
import { StatusBar } from 'expo-status-bar';
import { ScrollView } from 'react-native-gesture-handler';
import Fab2 from '../views/Fab2';


export default function Ix2({navigation}) {

    const handlePressSa = () => {
        Linking.openURL('tel:192')
    }
    const handlePressCIAT = () => {
        Linking.openURL('tel:0800-722-6001')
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

           <Text style={css.title}>O que se deve fazer em caso de intoxicação?{'\n'} </Text>
             
            <View style={css.image}>
           <Image 
                source={require('../assets/img/iximg.png')} />
           </View>


            <Text style={css.text}>

             <Text>{'\n'}Intoxicação é quando uma substância tóxica entra no organismo por meio da ingestão, inalação ou pela pele, 
                provocando sintomas como dor no abdome, vômitos ou confusão mental e, quando grave, pode colocar a vida da pessoa 
                em risco. Normalmente, a intoxicação é causada pela ingestão de alimentos mal conservados, no entanto, também pode 
                acontecer devido ao uso incorreto de medicamentos, consumo de drogas ilícitas ou álcool e contato com metais pesados, 
                por exemplo. Em caso de suspeita de intoxicação, é importante buscar ajuda médica assim que possível. O tratamento da 
                intoxicação depende da identificação da sua causa e pode envolver a lavagem gástrica, medicamentos para controlar a 
                pressão arterial ou frequência cardíaca e antídotos.{'\n'} {'\n'}</Text>
             <Text style={css.negrito}> Diferença entre intoxicação exógena e endógena{'\n'} {'\n'}</Text>
             <Text>A intoxicação exógena é quando substâncias são introduzidas no organismo, por meio da ingestão, absorção pela pele ou 
                inalação, por exemplo, prejudicando o seu funcionamento. Já a intoxicação endógena é causada pelo acúmulo de substâncias 
                maléficas que o próprio organismo produz, mas que costumam ser eliminadas através da ação do fígado e rins, podendo ser 
                acumuladas quando estes órgãos apresentam uma insuficiência.</Text>
             <Text style={css.negrito}>Principais sintomas {'\n'} {'\n'}</Text>
             <Text>•   Aumento ou diminuição da temperatura corporal;
             •   Suor intenso; {'\n'}
             •   Sonolência, confusão mental ou agitação; {'\n'}
             •   Falta de coordenação motora; {'\n'}
             •   Crise convulsiva; {'\n'}
             •   Aumento ou diminuição do diâmetro das pupilas; {'\n'}
             •   Alterações visuais, como borramento, turvação ou escurecimento; {'\n'}
             •   Batimentos cardíacos acelerados ou lentificados e arritmias; {'\n'}
             •   Pressão arterial baixa ou elevada; {'\n'}
             •   Dificuldade para respirar; {'\n'}
             •   Náusea e vômitos; {'\n'}
             •   Diarreia; {'\n'}
             •   Dor no abdome; {'\n'}
             •   Vermelhidão ou ferimentos na pele; {'\n'}
             •   Retenção ou incontinência urinária e fecal. {'\n'}
                Normalmente, os sintomas variam de acordo com a substância que o organismo teve contato e a sua quantidade. Além disso, 
                algumas substâncias, como o chumbo e outros metais pesados, podem se acumular aos poucos no organismo podendo levar 
                meses ou anos até os sintomas serem notados. {'\n'} {'\n'}  </Text>
             <Text style={css.negrito}>Tipos de intoxicação{'\n'} {'\n'}</Text>
             <Text style={css.negrito}>1. Intoxicação alimentar{'\n'} {'\n'}</Text>
             <Text> A intoxicação alimentar é quando alimentos contaminados por substâncias produzidas por microrganismos, como bactérias 
                e fungos, são ingeridos, podendo causar sintomas como náusea e diarreia. {'\n'} {'\n'} </Text>
             <Text style={css.negrito}>2. Intoxicação medicamentosa{'\n'} {'\n'}</Text>
             <Text> A intoxicação medicamentosa normalmente acontece quando medicamentos, como paracetamol, digoxina ou lítio, são utilizados 
                incorretamente, especialmente quando em doses acima daquelas recomendadas pelo médico. Neste caso, os sintomas variam de acordo 
                com o medicamento ingerido, podendo causar desde náusea, vômitos e perda de equilíbrio até confusão mental, crise convulsiva, 
                arritmias e coma{'\n'} {'\n'} </Text>
             <Text style={css.negrito}>3. Intoxicação alcoólica{'\n'} {'\n'}</Text>
             <Text> A intoxicação alcoólica geralmente acontece quando bebidas alcoólicas são consumidas em grande quantidade, podendo provocar 
                sintomas como fala lentificada, náusea, vômitos, falta de coordenação e, nos casos mais graves, coma. {'\n'} {'\n'} </Text>
             <Text style={css.negrito}>4. Intoxicação por chumbo{'\n'} {'\n'}</Text>
             <Text>A intoxicação por chumbo pode acontecer quando este metal, que pode estar presente em tintas, encanamentos antigos e poeira de 
                minérios ou obras, é inalado ou ingerido, causando sintomas como dor de cabeça, dificuldade de memória e fraqueza.{'\n'} {'\n'} </Text>
             <Text style={css.negrito}>5. Intoxicação por monóxido de carbono{'\n'} {'\n'}</Text>
             <Text>A intoxicação por monóxido de carbono acontece quando este gás é inalado em grande quantidade, devido a incêndios ou motores funcionando 
                em locais sem ventilação, por exemplo, podendo causar sintomas como dor de cabeça, náusea, arritmias e até coma.{'\n'} {'\n'} </Text>
             <Text style={css.negrito}>Primeiros socorros para intoxicação {'\n'} {'\n'}{'\n'}</Text>

              <Text>1. Ligar imediatamente para o SAMU 📞192, para pedir ajuda;{'\n'}{'\n'} 2.Entrar em contato com o Centro de Informação e Assistência 
              Toxicológica (CIAT), através do número 📞0800-722-6001</Text>  
                </Text>
                    
                <Text style={css.text}>    
                <Text>, para receber uma orientação dos profissionais 
                enquanto o socorro médico chega;{'\n'}{'\n'}
                3. Afastar a pessoa da substância tóxica, lavando com água caso esteja em contato com a pele, ou mudando de ambiente caso seja inalatório;{'\n'}{'\n'}
                4. Manter a pessoa deitada em posição lateral, para evitar ferir-se caso desmaie.{'\n'}{'\n'}{'\n'}
                Além disso, é importante tentar identificar a substância que provocou a intoxicação, checando caixas de remédios e recipientes de produtos de limpeza, por exemplo, 
                para ajudar os profissionais de saúde com mais informações.{'\n'} {'\n'} </Text>
             <Text style={css.negrito}>Tipos de intoxicação{'\n'} {'\n'}</Text>
             <Text>O tratamento para intoxicação depende da sua causa e gravidade, podendo, algumas vezes, não necessitar de tratamento específico. No entanto, nos casos
                 mais graves, medidas como injeção de soro, uso de oxigênio e medicamentos para controlar a pressão arterial e frequência cardíaca inicialmente podem ser indicadas. 
                 Algumas vezes, também podem ser utilizados antídotos para reverter os efeitos de algumas substâncias específicas no organismo. No entanto, não existem antídotos para 
                 todas as substâncias que causam intoxicação. Os principais antídotos em caso de intoxicação são: {'\n'} {'\n'} </Text>
                 </Text>

                 <View style={css.image}>
           <Image 
                source={require('../assets/img/iximg2.png')} style={css.imageTa}/>
           </View>
           <Text style={css.text}>

                 <Text>Além disso, caso a substância tenha sido ingerida, medidas como a lavagem gástrica ou intestinal e o uso de carvão ativado também podem ser indicadas, para evitar 
                    que a pessoa piore devido a sua absorção.{'\n'} {'\n'} </Text>
           </Text>

           <Text  style={css.link}>{'\n'} {'\n'}{'\n'} {'\n'}Revisão clínica por: Manuel Reis Enfermeiro{'\n'}
           https://www.tuasaude.com/sintomas-de-intoxicacao/ {'\n'} {'\n'}{'\n'} {'\n'}</Text>
           

            </ScrollView>
            <Fab2/>
        </View>
    );
    
}