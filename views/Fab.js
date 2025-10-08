import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Linking } from 'react-native';
import * as Animatable from 'react-native-animatable';

const BotaoFlutuante = () => {
  const [exibirOpcoes, setExibirOpcoes] = useState(false);

  const pressionarBotao = () => {
    setExibirOpcoes(!exibirOpcoes);
  };
  const handlePressBo = () => {
    Linking.openURL('tel:193')
}
const handlePressSa = () => {
    Linking.openURL('tel:192')
}

  return (
    <View style={styles.container}>
      {exibirOpcoes && (
        <View style={styles.opcoesContainer}>
          <TouchableOpacity onPress={handlePressSa} style={styles.opcoesBotao}>
            <Text style={styles.opcoesTextP}>SAMU</Text>
            <Text style={styles.opcoesTextH}>192</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={handlePressBo} style={styles.opcoesBotao}>
            <Text style={styles.opcoesTextP}>Bombeiro</Text>
            <Text style={styles.opcoesTextH}>193</Text>
          </TouchableOpacity>
        </View>
      )}
      <TouchableOpacity
        style={styles.botaoFlutuante}
        onPress={pressionarBotao}
      >
        <Animatable.Image
        source={exibirOpcoes ? require('../assets/img/botao-apagar.png') : require('../assets/img/telefone.png')}
          style={styles.staticImage}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'whitesmoke'
  },
  botaoFlutuante: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    padding: 15,
  },
  opcoesContainer: {
    flex: 1,
    position: 'absolute',
    bottom: 100,
    right: 20,
    padding: 5,
    width: 125,
    backgroundColor: '#f44337',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },
  opcoesTextP: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  opcoesTextH: {
    marginTop: -8,
    fontSize: 25,
    fontWeight: 'bold',
  },
  staticImage: {
    width: 48,
    height: 48,
  },
  opcoesBotao: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    backgroundColor: 'white',
    width: 100,
    height: 50,
    padding: 5,
    margin: 5,
    borderRadius: 10
  }
 
});

export default BotaoFlutuante;