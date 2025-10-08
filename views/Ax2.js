import React from 'react';
import {Text, View, Button,Image,Linking, TouchableOpacity  } from 'react-native';
import {css} from '../assets/css/Css';
import { StatusBar } from 'expo-status-bar';
import { ScrollView } from 'react-native-gesture-handler';
import Fab from '../views/Fab';

export default function Ax2({navigation}) {

    const handlePressSa = () => {
        Linking.openURL('tel:192')
    }
    const handlePressBo = () => {
        Linking.openURL('tel:193')
    }
    function linkExternal(){
      Linking.openURL('https://play.google.com/store/apps/details?id=com.nu.production');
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

            <Text style={css.title}>O que se deve fazer em caso de asfixia(engasgo)?</Text>

            <Text style={css.text}>

             <Text>A Asfixia, engasgo ou Sufocação está relacionada com a dificuldade respiratória que leva à falta de oxigénio no organismo. 
                As causas podem ser variadas, sendo a mais vulgar a obstrução das vias respiratórias por corpos estranhos (objectos de 
                pequenas dimensões, alimentos mal mastigados, etc.).{'\n'} {'\n'}</Text>
             <Text style={css.negrito}> Como agir? {'\n'} {'\n'}</Text>
             <Text> Na maior parte das vezes, o engasgamento é leve e, por isso, nesses casos é aconselhado:{'\n'} {'\n'}

                    1. Pedir para a pessoa tossir 5 vezes com força;{'\n'} {'\n'} 
                    2. Bater 5 vezes no meio das costas, mantendo a mão aberta e num movimento rápido de baixo para cima.{'\n'}{'\n'}{'\n'} 
                    Porém, se isso não funcionar, ou se o engasgamento for mais grave, como o que acontece ao comer alimentos moles como carne ou pão, 
                    deve-se iniciar imediatamente a manobra de Heimlich, que consiste em:{'\n'} {'\n'} {'\n'} 

                    1. Ficar de pé atrás da vítima, que também deve estar de pé, como mostra a imagem 1;{'\n'} {'\n'} 
                    2. Passar os braços à volta do tronco da pessoa;{'\n'} {'\n'} 
                    3. Cerrar o punho da mão que tem mais força e colocá-la, com o nó do polegar, sobre a boca do estômago da vítima, que fica entre as costelas, como na imagem 2;{'\n'} {'\n'} 
                    4. Colocar a outra mão sobre a mão que tem o punho cerrado;{'\n'} {'\n'} 
                    5. Fazer pressão com as mãos contra o estômago da pessoa, para dentro e para cima, como se fosse desenhar uma vírgula, como mostra a imagem 3. {'\n'} {'\n'}  </Text>

                    <View style={css.image}>
                 <Image 
                    source={require('../assets/img/aximg.png')}/>
                   </View>

                   <Text>A pressão criada por esta manobra no estômago ajuda a deslocar o objeto pela garganta acima, liberando as vias aéreas, mas não deve ser feita em 
                    crianças com menos de 2 anos ou grávidas. Após este procedimento é normal que a pessoa comece a tossir, por isso, é importante deixá-la tossir, pois é a 
                    melhor maneira de evitar o sufocamento.{'\n'} {'\n'}</Text>
                    <Text style={css.negrito}> O que fazer se nada resultar {'\n'} {'\n'}</Text>
                    <Text>Se após a manobra, a pessoa continuar engasgada e sem conseguir respirar por mais de 30 segundos, é recomendado chamar ajuda médica, ligando para o 📞192.
                        Nos casos em que se está sozinho e a tosse não está ajudando, pode-se seguir os seguintes passos:{'\n'} {'\n'}

                        1. Ficar na posição de 4 apoios, com os joelhos e mãos no chão;{'\n'} {'\n'}
                        2. Tirar o apoio dos dois braços ao mesmo tempo, esticando-os para a frente;{'\n'} {'\n'}
                        3. Deixar o tronco cair em direção ao chão de forma rápida, para empurrar o ar para fora dos pulmões.{'\n'} {'\n'}
                        Idealmente, esta manobra deve ser feita em cima de um tapete, mas numa superfície lisa e dura. No entanto, 
                        pode ser feita diretamente no chão, pois, embora exista risco de quebrar alguma costela, é uma manobra de 
                        emergência que pode ajudar a salvar a vida. Outra opção é realizar a manobra em cima de um balcão alto, 
                        apoiando o peso do corpo com os braços esticados sobre o balcão e depois deixando-o cair o tronco sobre o balcão com força.  {'\n'} {'\n'}</Text>
                    <Text style={css.negrito}>O que fazer quando o bebê engasga? {'\n'} {'\n'}</Text>
                    <Text>O bebê pode engasgar ao se alimentar, tomar mamadeira, mamar, ou mesmo com a própria saliva, causando sintomas como tosse, 
                        respiração ofegante, dificuldade para respirar, e, nos casos mais graves, lábios azulados e palidez. Nesses casos, é importante 
                        seguir algumas orientações para eliminar a causa do engasgo e, assim, o bebê conseguir voltar a respirar normalmente. Dessa forma, 
                        o que se deve fazer é: {'\n'} {'\n'} </Text>
                    <Text style={css.negrito}>1. Peça ajuda médica {'\n'} {'\n'}</Text>
                    <Text>•   Ligar rapidamente ou pedir que alguém ligue para o 📞192, para chamar uma ambulância ou SAMU </Text>
           </Text>
      
    <Text style={css.text}>

    <Text> Se preferir ligue para chamar os bombeiros 📞193 </Text>

    </Text>


    <Text style={css.text}>

    <Text>•   Observar se o bebê consegue respirar sozinho;{'\n'}{'\n'}
          Mesmo que o bebê esteja respirando com dificuldade, isso é bom sinal, pois as vias aéreas não estão 
          completamente fechadas. Neste caso, é normal ele tossir um pouco. Deixe-o tossir o quanto for preciso e 
          nunca tente tirar o objeto de sua garganta com as mãos porque ele pode entrar ainda mais profundamente na garganta.{'\n'}{'\n'} </Text>
          <Text style={css.negrito}>2. Inicie a manobra para desobstruir {'\n'} {'\n'}</Text>
                    
          <View style={css.image}>
                 <Image 
                    source={require('../assets/img/aximg2.png')}/>
                   </View>


                    <Text>{'\n'}{'\n'}1. Deitar a criança sobre o braço com a cabeça um pouco mais baixa que o tronco e observar se existe algum objeto em sua boca que possa ser removido facilmente;{'\n'}{'\n'}
                        2. Inclinar o bebê, com a barriga sobre o braço, para que o tronco fique mais baixo que as pernas, e dar 5 palmadas com a base da mão nas costas;{'\n'}{'\n'}
                        3. Se ainda assim não for suficiente, deve-se virar a criança de frente, ainda sobre o braço, e efetuar 5 compressões com os dedos médio e anular sobre o tórax, na região entre os mamilos.{'\n'}{'\n'}
                        4. Repetir a manobra até que a criança apresente choro ou tosse sem dificuldade. Caso a criança fique inconsciente, é indicado iniciar a massagem cardíaca enquanto espera pelo socorro.{'\n'}{'\n'}
                        Mesmo que a criança apresente melhora, caso ainda exista suspeita de obstrução das vias aéreas por algum objeto ou alimento é importante procurar um pronto socorro para uma avaliação.{'\n'}{'\n'} </Text>

                        

                        <Text style={css.negrito}>Como saber se o bebê está engasgado {'\n'} {'\n'}</Text>
                    <Text>Os sinais mais claros de que o bebê engasgou são:

                    •   Tosse, espirro, ânsia de vômito e choro durante a alimentação, por exemplo; {'\n'} {'\n'}
                    •   A respiração pode estar rápida e o bebê ficar ofegante; {'\n'} {'\n'}
                    •   Não conseguir respirar, o que pode pode causar lábios azulados e palidez ou vermelhidão na face; {'\n'} {'\n'}
                    •   Ausência de movimentos respiratórios; {'\n'} {'\n'}
                    •   Fazer muito esforço para respirar; {'\n'} {'\n'}
                    •   Emitir sons incomuns ao respirar; {'\n'} {'\n'}
                    •   Tentar falar mas não emitir nenhum som. {'\n'} {'\n'}
                        A situação é mais grave se o bebê não conseguir tossir ou chorar. Nesse caso os sintomas presentes são pele azulada ou arroxeada, esforço respiratório exagerado e eventual perda de consciência. Certos bebês podem parecer ter engasgado mas quando os pais tem certeza de que ele não colocou nada na boca, devem levar a criança para o hospital o mais rápido possível porque existe a suspeita 
                           de que ele alergia a algum alimento que tenha ingerido, o que causou inchaço das vias aéreas e está impedindo a passagem do ar. {'\n'}{'\n'} </Text>

                           <Text style={css.negrito}>Principais causas de engasgo no bebê {'\n'} {'\n'}</Text>
                    <Text>•   Tomar água, suco ou mamadeira na posição deitado ou recostado; {'\n'} {'\n'}
                          •   Enquanto está mamando; {'\n'} {'\n'}
                          •   Quando os pais colocam o bebê deitado depois dele comer ou mamar sem ter arrotado ou regurgitado ainda;{'\n'} {'\n'}
                          •   Ao comer grãos de arroz, feijão, pedaços de fruta escorregadias como manga ou banana;{'\n'} {'\n'}
                          •   Pequenos brinquedos ou peças soltas; {'\n'} {'\n'}
                          •   Moedas, botão; {'\n'} {'\n'}
                          •   Bala, chiclete, pipoca, milho, amendoim;{'\n'} {'\n'}
                          •   Pilhas, bateria ou íman que podem estar nos brinquedos.{'\n'} {'\n'}
                          No entanto, o bebê que engasga de forma frequente pode estar com dificuldade para engolir, o que pode indicar 
                          doenças como paralisia cerebral ou miopatia congênita. Por isso, principalmente se outros sinais, como atraso do 
                          desenvolvimento e dificuldade de alimentação, ocorrerem é importante consultar um neuropediatra ou pediatra para 
                          que possa identificar o que está acontecendo. {'\n'} {'\n'}</Text>

    </Text>
    <Text  style={css.link}>{'\n'} {'\n'}{'\n'} {'\n'}Revisão clínica por: Manuel Reis Enfermeiro{'\n'}
                                                      https://www.tuasaude.com/o-que-fazer-se-alguem-engasgar/ {'\n'} {'\n'}{'\n'} {'\n'}</Text>

            </ScrollView>
            <Fab />
        </View>
    );
    
}