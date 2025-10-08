import React from 'react';
import {Text, View, Button,Image,Linking, TouchableOpacity  } from 'react-native';
import {css} from '../assets/css/Css';
import { StatusBar } from 'expo-status-bar';
import { ScrollView } from 'react-native-gesture-handler';
import Fab from '../views/Fab';

export default function Avc({navigation}) {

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
                
            <Text style={css.title}>O que se deve fazer em caso de AVC?</Text>

            <Text style={css.text}>

             <Text>Em caso de AVC é importante que a pessoa que vai prestar o socorro mantenha a calma e chame a ambulância. 
                Em seguida, deve colocar a pessoa que sofreu o AVC de lado, com a cabeça um pouco levantada e apoiada, e verificar 
                se a pessoa está consciente ou não. Caso a pessoa fique inconsciente e deixe de respirar, é recomendado iniciar 
                as massagens cardíacas e fazer respiração boca a boca até que o socorro chegue. O AVC, chamado acidente vascular 
                cerebral, é uma condição em que ocorre redução ou interrupção do fornecimento de sangue para o cérebro devido a um 
                entupimento ou rompimento de uma artéria cerebral, levando a sintomas como dor de cabeça súbita e intensa, perda da 
                força ou dos movimentos de um lado do corpo, dificuldade para falar, confusão mental ou desmaio.</Text>
                </Text>

                <View style={css.image}>
                 <Image 
                    source={require('../assets/img/avcimg.png')}/>
                   </View>
                   <Text style={css.text}>
             <Text style={css.negrito}>Passo a passo dos primeiros socorros{'\n'} {'\n'}</Text>
             <Text>1. Manter a calma, acalmando também a pessoa com suspeita de AVC;{'\n'} {'\n'}
                2. Chamar uma ambulância, ligando para o número 📞192, informando os sintomas da pessoa, o local do ocorrido, número de telefone de contato e explicar o que aconteceu;</Text>
                </Text>
                 

                <Text style={css.text}>
                <Text>3. Deitar a pessoa de lado, com a cabeça ligeiramente elevada e apoiada, para evitar que a língua obstrua a garganta ou que a pessoa se engasgue caso desmaie e vomite;{'\n'} {'\n'}
                4. Cobrir com um cobertor, se possível, para manter a pessoa aquecida;{'\n'} {'\n'}
                5. Não dar comida ou bebida para a pessoa, para evitar engasgos;{'\n'} {'\n'}
                6. Identificar as queixas da pessoa, tentando saber se tem alguma doença ou se faz uso de medicamentos;{'\n'} {'\n'}
                7. Aguardar pelo socorro, observando se a pessoa está consciente.{'\n'} {'\n'}
                Se a pessoa ficar inconsciente e parar de respirar, é importante:{'\n'} {'\n'}
                •   Iniciar as massagens cardíacas, apoiando uma mão sobre a outra, mantendo os braços esticados e utilizando o peso do próprio corpo. O ideal é fazer 100 a 120 compressões por minuto;{'\n'} {'\n'}
                •   Fazer 2 respirações boca-a-boca, com máscara de bolso, a cada 30 massagens cardíacas;{'\n'} {'\n'}
                •   É preciso manter as manobras de reanimação, até que chegue a ambulância.{'\n'} {'\n'}
                No caso em que as massagens cardíacas são necessárias é importante ter atenção à maneira correta de realizar as compressões. É sempre importante que a pessoa seja socorrida imediatamente 
                para evitar sequelas graves, como paralisia ou perda do movimento de músculos, dificuldade para falar ou engolir, ou problemas de memória, por exemplo.{'\n'} {'\n'}  </Text>
                <Text style={css.negrito}>Como saber se é AVC{'\n'} {'\n'}</Text>
             <Text>Para conseguir identificar se uma pessoa está tendo um AVC pode-se pedir para:{'\n'} {'\n'}
             •   Sorrir: neste caso, a pessoa pode apresentar a face ou apenas a boca torta, sendo que um dos lados do lábio permanece caído;{'\n'} {'\n'}
             •   Levantar um braço: é comum que a pessoa com AVC não consiga levantar o braço devido à falta de força, parecendo que está transportando algo muito pesado;{'\n'} {'\n'}
             •   Dizer uma frase pequena: no caso de um AVC, a pessoa apresenta fala arrastada, imperceptível ou ter um tom de voz muito baixo. Por exemplo, pode-se pedir para repetir a frase: "O céu é azul" ou pedir para dizer uma frase de uma música.
               Se a pessoa apresentar alguma alteração após dar estas ordens é possível que tenha tido um AVC. Além disso, a pessoa pode apresentar outros sintomas como dormência de um lado do corpo, dificuldade em ficar em pé, podendo mesmo cair devido à falta de força dos músculos e pode urinar na roupa, sem nem perceber.
               Em alguns casos, a pessoa pode apresentar confusão mental, não compreendendo ordens muito simples como abrir os olhos ou pegar numa caneta, além de poder ter dificuldade em enxergar e ter dor de cabeça muito forte.</Text>
         
           </Text>

           <Text  style={css.link}>{'\n'} {'\n'}{'\n'} {'\n'}Revisão clínica por: Manuel Reis Enfermeiro{'\n'}
           https://www.tuasaude.com/primeiros-socorros-para-avc/{'\n'} {'\n'}{'\n'} {'\n'}</Text>

            </ScrollView>
            <Fab />
        </View>
    );
    
}