import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Linking } from 'react-native';
import * as Animatable from 'react-native-animatable';

const BotaoFlutuante = () => {
  const [exibirOpcoes, setExibirOpcoes] = useState(false);

  const pressionarBotao = () => {
    setExibirOpcoes(!exibirOpcoes);
  };
  const handlePressCIAT = () => {
    Linking.openURL('tel:08007226001')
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
          
          <TouchableOpacity onPress={handlePressCIAT} style={styles.opcoesBotao2}>
            <Text style={styles.opcoesTextP}>CIAT</Text>
            <Text style={styles.opcoesTextH_1}>08007226001</Text>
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
  opcoesTextH_1: {
    marginTop: -8,
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center'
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
  },
  opcoesBotao2: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    backgroundColor: 'white',
    width: 100,
    height: 80,
    padding: 5,
    margin: 5,
    borderRadius: 10
  }
 
});

export default BotaoFlutuante;