import React, { useEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { createTables } from './services/dbservice';

// Telas
import TelaMenu from './componentes/Menu';
import TelaTemas from './componentes/Tema';
import TelaPerguntas from './componentes/Pergunta';
import TelaJogar from './componentes/Quiz/Jogar';
import TelaQuiz from './componentes/Quiz/Quiz';
import TelaResultado from './componentes/Quiz/Resultado';

const Stack = createStackNavigator();

export default function App() {
  useEffect(() => {
    createTables(); // cria tabelas se não existirem
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Menu" component={TelaMenu} />
        <Stack.Screen name="Temas" component={TelaTemas} />
        <Stack.Screen name="Perguntas" component={TelaPerguntas} />
        <Stack.Screen name="Jogar" component={TelaJogar} />
        <Stack.Screen name="Quiz" component={TelaQuiz} />
        <Stack.Screen name="Resultado" component={TelaResultado} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
