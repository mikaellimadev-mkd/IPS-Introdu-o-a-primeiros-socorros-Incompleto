import React from 'react';
import {Text, View, Button,Image,Linking, TouchableOpacity,} from 'react-native';
import {css} from '../assets/css/Css';
import { StatusBar } from 'expo-status-bar';
import { ScrollView } from 'react-native-gesture-handler';
import Fab from '../views/Fab';



export default function Am2({navigation}) {

       const handlePressBo = () => {
              Linking.openURL('tel:193')
          }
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

            <Text style={css.title}>O que se deve fazer em caso de afogamento?</Text>

           
            
            <Text style={css.text}>

             <Text style={css.negrito}> 1. Pedir ajuda para outra pessoa que esteja próxima ao local {'\n'} {'\n'}</Text>
             <Text> Para que ambas possam seguir com o socorro;{'\n'} {'\n'}</Text>
             
            
           </Text>

           <Text style={css.negrito}> 2. Ligar imediatamente para a ambulância dos bombeiros: 📞193 {'\n'}{'\n'}Caso não seja possível, deve-se ligar para o SAMU: 📞192 </Text>
             

            <Text style={css.text}>

             <Text style={css.negrito}>{'\n'} {'\n'} 3. Fornecer algum material flutuante para a pessoa que está se afogando {'\n'} {'\n'}</Text>
             <Text> Como garrafas de plástico vazias, pranchas de surf ou materiais de isopor ou de espumas;{'\n'} {'\n'}</Text>
             <Text style={css.negrito}> 4. Tentar realizar o socorro sem entrar na água {'\n'} {'\n'}</Text>
             <Text> Caso a pessoa se encontre a menos de 4 metros de distância, é possível estender um galho ou 
                cabo de vassoura, entretanto, se a vítima estiver a mais de 4 metros de distância, pode-se jogar 
                uma boia com uma corda, segurando na extremidade oposta. Quando a vítima está próxima, é importante 
                oferecer sempre o pé ao invés da mão, pois com o nervosismo, a vítima pode puxar o socorrista para 
                dentro da água;</Text>
           </Text>

           <Text style={css.text}>

             <Text style={css.negrito}> 5. Entrar na água somente se souber nadar {'\n'} {'\n'}</Text>
             <Text> Caso a pessoa seja retirada da água, é importante verificar a respiração, durante 
                10 segundos, observando os movimentos do tórax e escutando o ar sair pelo nariz. Se 
                estiver respirando, é importante deixar a pessoa deitada de lado até que os profissionais 
                cheguem no local;{'\n'} {'\n'}</Text>
             <Text style={css.negrito}> 6. Se a pessoa estiver consciente {'\n'} {'\n'}</Text>
             <Text> Se não apresentar sintomas, somente com tosse seca ou com a presença de 
                espuma na boca, é recomendado observar a respiração, pedindo a pessoa para 
                deitar de lado, mantendo-a aquecida, relaxada e calma até a chegada dos 
                bombeiros ou SAMU;;</Text>
           </Text>
            
           <Text style={css.text}>

                  <Text style={css.negrito}> 7. Se estiver inconsciente e não estiver respirando {'\n'} {'\n'}</Text>
                  <Text> Para confirmar que a pessoa não está respirando deve-se aproximar o ouvido do nariz e da boca 
                    da vítima e realizar o método “VOS”: Ver se existem movimentos do tórax, Ouvir se existe barulho de 
                    respiração e Sentir se há ar saindo da boca ou nariz. Se a pessoa estiver inconsciente e não estiver 
                    respirando, antes da equipe de socorro chegar no local, é preciso iniciar a massagem cardíaca: {'\n'} {'\n'}</Text>
                  <Text style={css.negrito}> Aqui está os passos a seguir: {'\n'} {'\n'}</Text>
                  <Text style={css.negrito}> Como fazer em adultos? {'\n'} {'\n'}</Text>
                  <Text> 1. Ligar para os bombeiros, no 193, ou para o SAMU, no 192;{'\n'}{'\n'}
                         2.  Deitar a pessoa em uma superfície firme, com a barriga para cima;{'\n'}{'\n'}
                         3. Posicionar as mãos sobre o peito da vítima, entrelaçando os dedos e mantendo os braços esticados, 
                         como mostra a figura abaixo;{'\n'}{'\n'}
                         4. Empurrar as mãos com força contra o peito, entre os mamilos, utilizando o peso do próprio corpo, e 
                         fazendo 2 compressões por segundo até que a vítima se recupere ou até a chegada do socorro. É importante 
                         deixar que o tórax da pessoa volte à posição normal entre cada empurrão.
                  </Text>
                  </Text>

                  <View style={css.image}>
           <Image 
                source={require('../assets/img/amimg.png')} />
           </View>

           
           <Text style={css.text}>

                    <Text> A massagem cardíaca normalmente é intercalada com 2 respirações a cada 30 compressões, no entanto, 
                           caso seja uma pessoa desconhecida ou caso não se sinta à vontade para fazer as respirações, as compressões 
                        devem ser mantidas de forma contínua até à chegada da ambulância. Embora a massagem possa ser feita por 
                        apenas 1 pessoa, é um processo muito cansativo e, por isso, caso exista outra pessoa disponível é aconselhado 
                        revezar a cada 2 minutos, por exemplo, trocando depois das respirações.{'\n'} {'\n'}
                        As compressões devem ser mantidas, idealmente, atá a chegada da ajuda médica ou até que a vítima recupere, mas
                         também podem ser interrompidas em caso de exaustão física. Nos casos em que existem outras pessoas disponíveis 
                         que saibam realizar compressões, o recomendado é que se faça troca regular entre 2 pessoas, aproveitando o momento 
                         das respirações para fazer a troca, evitando que as compressões sejam paradas por mais de 30 segundos.
                        </Text>
                    </Text>

                    <Text style={css.text}>

             <Text style={css.negrito}> Como fazer em crianças? {'\n'} {'\n'}</Text>
             <Text> Para fazer a massagem cardíaca em crianças de até 10 anos os passos são ligeiramente diferentes:{'\n'} {'\n'}
                    Chame uma ambulância ligando para o número 192;{'\n'} {'\n'}
                    Deite a criança numa superfície dura e posicione seu queixo mais para cima para facilitar a respiração;{'\n'} {'\n'}
                    Faça duas respirações boca a boca;{'\n'} {'\n'}
                    Apoie a palma de uma das mãos, com os dedos levantados, no peito da criança, entre os mamilo;{'\n'} {'\n'}
                    Pressione o tórax com somente 1 mão, contando 2 compressões por segundo até a chegada do resgate.{'\n'} {'\n'}
                    Faça 2 respirações boca-a-boca a cada 15 compressões.{'\n'} {'\n'}
                    Ao contrário dos adultos, as respirações na criança devem ser mantidas para facilitar a oxigenação dos pulmões.
             </Text>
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
                         Inicie com 5 respirações lentas de 1 segundo boca a boca. O ideal é cobrir a boca e o nariz do bebê com a boca. Em alguns casos, {'\n'} {'\n'}
                         o bebê pode voltar a respirar e, aí, deve-se interromper o suporte. Porém, caso o bebê continue sem respirar, deve-se avançar para os seguintes passos;{'\n'} {'\n'}
                         Posicione 2 dedos sobre o meio do peito, normalmente são colocados o dedos indicador e médio entre os mamilos, como mostra a figura;{'\n'} {'\n'}
                         Pressione os dedos para baixo, contando 2 empurrões por segundo, até a chegada do resgate.{'\n'} {'\n'}
                         Faça 2 respirações boca-a-boca após cada 15 compressões com os dedos.{'\n'} {'\n'}
                         Assim como nas crianças, no bebê as respirações a cada 15 compressões também devem ser mantidas para garantir que existe oxigênio chegando no cérebro.{'\n'} {'\n'}</Text>
                  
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
                    https://www.tuasaude.com/como-fazer-massagem-cardiaca/  {'\n'} {'\n'}{'\n'} {'\n'}</Text>

            </ScrollView>
            <Fab />
        </View>
    );
}

