import React, {useState,useEffect} from 'react';
import {css} from './assets/css/Css';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import {Home,Home2,Login,Cadastro,Am,Ft,Qm,Cv,Ce,Avc,Dm,Ix,Ax,Pc,Sn,Hm,Am2,Ft2,Qm2,Cv2,Ce2,Dm2,Ix2,Ax2} from './views';



export default function App() {

  const Stack = createStackNavigator();

  return (

    <NavigationContainer>
      <Stack.Navigator>
        
        <Stack.Screen
                name="Home"
                component={Home}
                options={{
                title:"Instruções de Primeiro Socorros",
                headerStyle:{backgroundColor:"#d20000"},
                headerTintColor:'#fff',
                headerTitleAlign: 'center',
                headerTitleStyle:{fontSize: 20 ,fontWeight:'bold', alignSelf: 'center'}
            }}
        />

          <Stack.Screen
                name="Home2"
                component={Home2}
                options={{
                title:"Instruções de Primeiro Socorros",
                headerStyle:{backgroundColor:"#d20000"},
                headerTintColor:'#fff',
                headerTitleAlign: 'center',
                headerTitleStyle:{fontSize: 20 ,fontWeight:'bold', alignSelf: 'center'}
            }}
         />

        <Stack.Screen name="Am" 
                      component={Am}
                      options={{
                        title:"Afogamento",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
        <Stack.Screen name="Ft" 
                      component={Ft}
                      options={{
                        title:"Fratura",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
        <Stack.Screen name="Qm" 
                      component={Qm} 
                      options={{
                        title:"Queimadura",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
        <Stack.Screen name="Cv" 
                      component={Cv} 
                      options={{
                        title:"convulsão",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
        <Stack.Screen name="Ce" 
                      component={Ce} 
                      options={{
                        title:"Choque Elétrico",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
        <Stack.Screen name="Avc" 
                      component={Avc} 
                      options={{
                        title:"AVC",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
        <Stack.Screen name="Dm" 
                      component={Dm} 
                      options={{
                        title:"Desmaio",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
        <Stack.Screen name="Ix" 
                      component={Ix} 
                      options={{
                        title:"Intoxicação",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
          <Stack.Screen name="Ax" 
                      component={Ax} 
                      options={{
                        title:"asfixia",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 

            <Stack.Screen name="Pc" 
                      component={Pc} 
                      options={{
                        title:"Parada Cardíaca",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 

              <Stack.Screen name="Sn" 
                      component={Sn} 
                      options={{
                        title:"Sangramento Nasal",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 

            <Stack.Screen name="Hm" 
                      component={Hm} 
                      options={{
                        title:"Hemorragia",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
                 <Stack.Screen name="Am2" 
                      component={Am2}
                      options={{
                        title:"Afogamento",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
        <Stack.Screen name="Ft2" 
                      component={Ft2}
                      options={{
                        title:"Fratura",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
        <Stack.Screen name="Qm2" 
                      component={Qm2} 
                      options={{
                        title:"Queimadura",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
        <Stack.Screen name="Cv2" 
                      component={Cv2} 
                      options={{
                        title:"convulsão",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
        <Stack.Screen name="Ce2" 
                      component={Ce2} 
                      options={{
                        title:"Choque Elétrico",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
        
        <Stack.Screen name="Dm2" 
                      component={Dm2} 
                      options={{
                        title:"Desmaio",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
        <Stack.Screen name="Ix2" 
                      component={Ix2} 
                      options={{
                        title:"Intoxicação",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 
          <Stack.Screen name="Ax2" 
                      component={Ax2} 
                      options={{
                        title:"asfixia",
                        headerStyle:{backgroundColor:"#d20000"},
                        headerTintColor:'#fff',
                        headerTitleAlign: 'center',
                        headerTitleStyle:{fontSize: 25 ,fontWeight:'bold', alignSelf:'center'}
                    }}
                /> 

          <Stack.Screen name="Login" options={{headerTransparent: true,
                        headerTitle:'',
                        headerTintColor:'white'}} component={Login} />
          <Stack.Screen name="Cadastro" options={{headerTransparent: true,
                        headerTitle:'',
                        headerTintColor:'white'}} component={Cadastro}  />
                
        
      </Stack.Navigator>
    </NavigationContainer>


);
}