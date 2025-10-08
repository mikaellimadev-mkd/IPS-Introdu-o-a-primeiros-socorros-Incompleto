import React from 'react';
import {Text, View, Button,Image,Linking, TouchableOpacity,} from 'react-native';
import {css} from '../assets/css/Css';
import { StatusBar } from 'expo-status-bar';
import { ScrollView } from 'react-native-gesture-handler';
import Fab from '../views/Fab';

export default function Pc({navigation}) {

    const handlePressBo = () => {
        Linking.openURL('tel:193')
    }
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

            <Text style={css.title}>O que se deve fazer em caso de parada cardíaca?</Text>

            <Text style={css.text}>
             <Text>1. Dor forte no peito que vai piorando ou que irradia para as costas, braços ou mandíbula;{'\n'} {'\n'}
              2. Falta de ar ou dificuldade em respirar;{'\n'} {'\n'}
              3. Dificuldade em falar de forma clara;{'\n'} {'\n'}
              4. Formigamento no braço esquerdo;{'\n'} {'\n'}
              5. Tonturas frequentes e cansaço excessivo;{'\n'} {'\n'}
              6. Náuseas e dor no estômago;{'\n'} {'\n'}
              7. Suores frios.{'\n'} {'\n'}
              Quando surgem vários destes sinais, existe um maior risco de acontecer uma parada cardíaca e, por isso, é importante ir imediatamente 
              para o pronto-socorro ou chamar uma ambulância. Caso a pessoa desmaie é importante avaliar se está respirando. Se a pessoa não estiver 
              respirando, deve-se iniciar a massagem cardíaca. A parada cardíaca também pode ser conhecida como parada cardiorrespiratória ou parada 
              cardíaca súbita e acontece quando o coração deixa de bater.{'\n'} {'\n'}</Text>
             <Text style={css.negrito}> Por que pode acontecer dor no estômago? {'\n'} {'\n'}</Text>
             <Text> Algumas pessoas com alterações cardíacas podem ter dor no estômago, indigestão ou azia. A diminuição do fluxo sanguíneo para o 
                coração pode levar à dor ou pressão que irradia para a parte superior do abdômen, o que pode ser confundido com dor no estômago. Isso 
                acontece porque um nervo do sistema nervoso central inerva para vários órgãos do corpo, se ramificando no coração e no estômago. Para 
                diferenciar os sintomas, as alterações gástricas normalmente são acompanhadas por arrotos, inchaço abdominal e excesso de gases, 
                enquanto que nas alterações cardíacas existe sensação de aperto no peito, falta de ar e dor nos braços ou na mandíbula, por exemplo.</Text>
                <Text style={css.negrito}>Primeiros socorros para parada cardíaca{'\n'} {'\n'}</Text>
                </Text>

                <View style={css.image}>
           <Image 
                source={require('../assets/img/amimg.png')}/>
           </View>
           <Text style={css.text}>
             <Text>{'\n'} {'\n'}1. Chamar uma ambulância, ligando para o 📞192;</Text>
             </Text>

             <Text style={css.text}>
             <Text>2. Avaliar se a pessoa está respirando, colocando o rosto perto do nariz e da boca para ouvir os sons da respiração e, ao mesmo tempo, olhando para o peito, 
               para observar se está subindo e descendo:{'\n'} {'\n'}
               •   Se houver respiração: colocar a pessoa em posição lateral de segurança, esperar a chegada da ajuda médica e ir verificando regularmente a respiração;{'\n'} {'\n'}
               •   Se não houver respiração: virar a pessoa de barriga para cima numa superfície dura e iniciar a massagem cardíaca.{'\n'} {'\n'}
               3. Para fazer a massagem cardíaca:{'\n'} {'\n'}
               •   Colocar as duas mãos no centro do peito com os dedos entrelaçados, no ponto médio entre os mamilos;{'\n'} {'\n'}
               •   Fazer compressões mantendo os braços esticados e empurrando o peito para baixo até que as costelas desçam cerca de 5 cm;{'\n'} {'\n'}
               •   Manter as compressões até a chegada da ajuda médica num ritmo de 2 compressões por segundo.{'\n'} {'\n'}
               A respiração boca a boca pode ser feita a cada 30 compressões, fazendo-se 2 inalações para o interior da boca da vítima. No entanto, esse passo não é necessário, 
               podendo ser ignorado caso a vítima seja uma pessoa desconhecida ou não se sinta à vontade para fazer a respiração. No caso de não ser feita a respiração boca a boca, 
               as compressões devem ser feitas continuamente até a chegada da equipe médica. Embora a massagem possa ser feita por 
                        apenas 1 pessoa, é um processo muito cansativo e, por isso, caso exista outra pessoa disponível é aconselhado 
                        revezar a cada 2 minutos, por exemplo, trocando depois das respirações.{'\n'} {'\n'}</Text>
               <Text style={css.negrito}>Quem tem maior risco de parada cardíaca {'\n'} {'\n'}</Text>
             <Text>Embora possa acontecer sem causa aparente, a parada cardíaca é mais frequente em pessoas com doenças do coração, como:{'\n'}
             •   Doença coronária;{'\n'}
             •   Cardiomegalia;{'\n'}
             •   Arritmia cardíaca maligna não tratada;{'\n'}
             •   Problemas nas valvas cardíacas.{'\n'}
                 Além disso, o risco de parada cardíaca também é maior em pessoas que fumam, que têm um estilo de vida sedentário, que têm 
                 pressão alta descontrolada ou que fazem uso de substâncias ilícitas.{'\n'} {'\n'}</Text>
             <Text style={css.negrito}>Sequelas da parada cardíaca{'\n'} {'\n'}</Text>
             <Text>A principal sequela da parada cardíaca é a morte, no entanto nem sempre uma parada cardíaca deixa sequelas, pois elas são mais frequentes nas vítimas que ficaram 
                   muito tempo na ausência de batimentos cardíacos, pois são os batimentos que levam o oxigênio através do sangue para todos os órgãos, inclusive o cérebro.
                   Assim, se a vítima for atendida rapidamente, há uma menor probabilidade de ocorrer sequelas, mas isso também vai depender da saúde em geral. Algumas vítimas de 
                   parada cardíaca podem ter sequelas como uma alteração neurológica, dificuldade na fala e alterações de memória.{'\n'} {'\n'}</Text>
           

           <Text style={css.negrito}> Como fazer em crianças? {'\n'} {'\n'}</Text>
             <Text> Para fazer a massagem cardíaca em crianças de até 10 anos os passos são ligeiramente diferentes:{'\n'} {'\n'}
                    Chame uma ambulância ligando para o número 192;{'\n'} {'\n'}
                    Deite a criança numa superfície dura e posicione seu queixo mais para cima para facilitar a respiração;{'\n'} {'\n'}
                    Faça duas respirações boca a boca;{'\n'} {'\n'}
                    Apoie a palma de uma das mãos, com os dedos levantados, no peito da criança, entre os mamilo;{'\n'} {'\n'}
                    Pressione o tórax com somente 1 mão, contando 2 compressões por segundo até a chegada do resgate.{'\n'} {'\n'}
                    Faça 2 respirações boca-a-boca a cada 15 compressões.{'\n'} {'\n'}
                    Ao contrário dos adultos, as respirações na criança devem ser mantidas para facilitar a oxigenação dos pulmões. </Text>
                    
             </Text>
              

              <View style={css.image}>
           <Image 
                source={require('../assets/img/amimg2.png')} />
           </View>

           <Text style={css.text}>

                  <Text style={css.negrito}> Como fazer em bebês? {'\n'} {'\n'}</Text>
                  <Text> No caso de um bebê deve-se tentar manter a calma e seguir os seguintes passos:

                         Chame uma ambulância, ligando para o número 192;{'\n'} {'\n'}
                         Deite o bebê de barriga para cima sobre uma superfície dura;{'\n'} {'\n'}
                         Posicione o queixo do bebê mais para cima, para facilitar a respiração;{'\n'} {'\n'}
                         Retire qualquer objeto da boca do bebê que possa estar dificultando a passagem de ar;{'\n'} {'\n'}
                         Inicie com 5 respirações lentas de 1 segundo boca a boca. O ideal é cobrir a boca e o nariz do bebê com a boca. Em alguns casos, 
                         o bebê pode voltar a respirar e, aí, deve-se interromper o suporte. Porém, caso o bebê continue sem respirar, deve-se avançar para os seguintes passos;{'\n'} {'\n'}
                         Posicione 2 dedos sobre o meio do peito, normalmente são colocados o dedos indicador e médio entre os mamilos, como mostra a figura;{'\n'} {'\n'}
                         Pressione os dedos para baixo, contando 2 empurrões por segundo, até a chegada do resgate.{'\n'} {'\n'}
                         Faça 2 respirações boca-a-boca após cada 15 compressões com os dedos.{'\n'} {'\n'}
                         Assim como nas crianças, no bebê as respirações a cada 15 compressões também devem ser mantidas para garantir que existe oxigênio chegando no cérebro.</Text>
                  
            </Text>

            <View style={css.image}>
           <Image 
                source={require('../assets/img/amimg3.png')} />
           </View>

           <Text style={css.text}>

                 <Text style={css.negrito}>Importância da massagem cardíaca{'\n'} {'\n'}</Text>
                      <Text>Fazer a massagem cardíaca é muito importante para substituir o trabalho do coração e manter o cérebro da pessoa bem oxigenado, enquanto a ajuda profissional 
                        está chegando. Dessa forma é possível reduzir os danos neurológicos que podem começar a surgir em apenas 3 ou 4 minutos quando o coração não está bombeando mais sangue.{'\n'} {'\n'}

                        Atualmente, a Sociedade Brasileira de Cardiologia indica a realização de massagem cardíaca sem a necessidade de se fazer as respirações boca a boca em pacientes adultos. 
                        O mais importante nesses pacientes é fazer uma massagem cardíaca eficaz, ou seja, capaz de fazer o sangue circular em cada compressão do tórax. Já em crianças, as respirações 
                        devem ser realizadas a cada 30 compressões porque, nestes casos, a maior causa de parada cardíaca é por hipóxia, ou seja, falta de oxigenação.{'\n'} {'\n'}</Text>
                      
                    </Text>

                    <Text  style={css.link}>{'\n'} {'\n'}{'\n'} {'\n'}Revisão clínica por: Manuel Reis Enfermeiro{'\n'}
                    https://www.tuasaude.com/sintomas-de-parada-cardiaca/{'\n'} {'\n'}{'\n'} {'\n'}</Text>

            </ScrollView>
            <Fab/>
        </View>
    );
    
}