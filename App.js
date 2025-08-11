import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, TextInput, ScrollView, StyleSheet, Alert } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Picker } from '@react-native-picker/picker';

const Stack = createNativeStackNavigator();

function classificarIMC(imc) {
  if (imc < 18.5) return 'Abaixo do peso';
  if (imc < 24.9) return 'Peso normal';
  if (imc < 29.9) return 'Sobrepeso';
  return 'Obesidade';
}

function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.splashContainer}>
      <Image source={require('./assets/logo.png')} style={styles.logo} />
    </View>
  );
}

function HomeScreen({ navigation }) {
  return (
    <View style={styles.homeContainer}>
      <Image source={require('./assets/logo.png')} style={styles.logoSmall} />
      <Text style={styles.questionText}>O que te trouxe aqui?</Text>
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.navigate('CadastrarPaciente')}
        >
          <Image source={require('./assets/icone1.png')} style={styles.iconImageLarge} />
          <Text style={styles.buttonText}>Cadastrar paciente</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.navigate('PacientesCadastrados')}
        >
          <Image source={require('./assets/icone2.png')} style={styles.iconImageLarge} />
          <Text style={styles.buttonText}>Pacientes cadastrados</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function CadastrarPaciente({ navigation, adicionarPaciente }) {
  const [nome, setNome] = useState('');
  const [peso, setPeso] = useState('');
  const [idade, setIdade] = useState('');
  const [altura, setAltura] = useState('');
  const [sexo, setSexo] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [endereco, setEndereco] = useState('');

  const handleSalvar = () => {
    const camposFaltando = [];
    if (!nome.trim()) camposFaltando.push('Nome');
    if (!peso.trim()) camposFaltando.push('Peso');
    if (!idade.trim()) camposFaltando.push('Idade');
    if (!altura.trim()) camposFaltando.push('Altura');
    if (!sexo) camposFaltando.push('Sexo');

    if (camposFaltando.length > 0) {
      Alert.alert(
        'Campos faltando',
        `Por favor, preencha os campos: ${camposFaltando.join(', ')}`
      );
      return;
    }

    const pesoNum = parseFloat(peso);
    const alturaNum = parseFloat(altura);
    const imc = pesoNum / (alturaNum * alturaNum);
    const classificacao = classificarIMC(imc);

    const novoPaciente = {
      nome: nome.trim(),
      peso,
      idade,
      altura,
      sexo,
      telefone,
      email,
      endereco,
      imc: imc.toFixed(2),
      classificacao
    };

    adicionarPaciente(novoPaciente);

    Alert.alert(
      'Paciente salvo com sucesso!',
      `IMC: ${imc.toFixed(2)}\nClassificação: ${classificacao}`
    );

    setNome('');
    setPeso('');
    setIdade('');
    setAltura('');
    setSexo('');
    setTelefone('');
    setEmail('');
    setEndereco('');

    navigation.navigate('PacientesCadastrados');
  };

  return (
    <View style={styles.homeContainer}>
      <Image source={require('./assets/logo.png')} style={styles.logoSmall} />
      <View style={styles.card}>
        <Text style={styles.formTitle}>Cadastrar paciente</Text>
        <ScrollView>
          <TextInput style={styles.input} placeholder="Nome completo" value={nome} onChangeText={setNome} />
          <View style={styles.row}>
            <TextInput
              style={styles.inputHalf}
              placeholder="Peso (kg)"
              value={peso}
              onChangeText={setPeso}
              keyboardType="numeric"
            />
            <TextInput
              style={styles.inputHalf}
              placeholder="Idade"
              value={idade}
              onChangeText={setIdade}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.row}>
            <TextInput
              style={styles.inputHalf}
              placeholder="Altura (m)"
              value={altura}
              onChangeText={setAltura}
              keyboardType="numeric"
            />
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={sexo}
                onValueChange={setSexo}
                style={styles.picker}
              >
                <Picker.Item label="Selecione o sexo" value="" color="#888" />
                <Picker.Item label="Masculino" value="Masculino" />
                <Picker.Item label="Feminino" value="Feminino" />
                <Picker.Item label="Outro" value="Outro" />
              </Picker>
            </View>
          </View>

          <View style={styles.row}>
            <TextInput
              style={styles.inputHalf}
              placeholder="Telefone"
              value={telefone}
              onChangeText={setTelefone}
              keyboardType="phone-pad"
            />
            <TextInput
              style={styles.inputHalf}
              placeholder="E-mail"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
          </View>

          <TextInput
            style={styles.input}
            placeholder="Endereço"
            value={endereco}
            onChangeText={setEndereco}
          />
        </ScrollView>
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSalvar}>
        <Text style={styles.saveButtonText}>Salvar paciente</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.voltar}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

function PacientesCadastrados({ navigation, pacientes }) {
  const [searchText, setSearchText] = useState('');

  const pacientesFiltrados = pacientes.filter(paciente =>
    paciente.nome.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={styles.homeContainer}>
      <Image source={require('./assets/logo.png')} style={styles.logoSmall} />
      <View style={styles.card}>
        <Text style={styles.formTitle}>Pacientes Cadastrados</Text>
        <TextInput
          style={styles.input}
          placeholder="Pesquisar nome"
          value={searchText}
          onChangeText={setSearchText}
        />
        <ScrollView>
          {pacientesFiltrados.map((paciente, index) => (
            <TouchableOpacity
              key={index}
              style={styles.pacienteItem}
              onPress={() => navigation.navigate('DetalhesPaciente', { paciente })}
            >
              <Text style={styles.pacienteText}>{paciente.nome}</Text>
            </TouchableOpacity>
          ))}
          {pacientesFiltrados.length === 0 && (
            <Text style={{ textAlign: 'center', color: '#888', marginTop: 10 }}>
              Nenhum paciente encontrado.
            </Text>
          )}
        </ScrollView>
      </View>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.voltar}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

function DetalhesPaciente({ route, navigation }) {
  const { paciente } = route.params;

  return (
    <View style={styles.homeContainer}>
      <Image source={require('./assets/logo.png')} style={styles.logoSmall} />
      <View style={styles.card}>
        <Text style={styles.formTitle}>Detalhes do Paciente</Text>
        <Text style={styles.infoText}>Nome: {paciente.nome}</Text>
        <Text style={styles.infoText}>Idade: {paciente.idade}</Text>
        <Text style={styles.infoText}>Peso: {paciente.peso} kg</Text>
        <Text style={styles.infoText}>Altura: {paciente.altura} m</Text>
        <Text style={styles.infoText}>IMC: {paciente.imc}</Text>
        <Text style={styles.infoText}>Classificação: {paciente.classificacao}</Text>
        <Text style={styles.infoText}>Sexo: {paciente.sexo}</Text>
        <Text style={styles.infoText}>Telefone: {paciente.telefone}</Text>
        <Text style={styles.infoText}>E-mail: {paciente.email}</Text>
        <Text style={styles.infoText}>Endereço: {paciente.endereco}</Text>
      </View>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.voltar}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  const [pacientes, setPacientes] = useState([
    {
      nome: 'Miriã Nogueira de Carvalho',
      idade: '17',
      peso: '55',
      altura: '1.60',
      sexo: 'Feminino',
      telefone: '(11) 91234-5678',
      email: 'miria.carvalho@gmail.com',
      endereco: 'Rua das Flores, 123 - SP',
      imc: (55 / (1.60 * 1.60)).toFixed(2),
      classificacao: classificarIMC(55 / (1.60 * 1.60))
    },
    {
      nome: 'Marcella Hellena Custódio Pereira',
      idade: '17',
      peso: '55',
      altura: '1.58',
      sexo: 'Feminino',
      telefone: '(21) 99876-5432',
      email: 'marcella.hp@gmail.com',
      endereco: 'Av. Brasil, 456 - RJ',
      imc: (55 / (1.58 * 1.58)).toFixed(2),
      classificacao: classificarIMC(55 / (1.58 * 1.58))
    }
  ]);

  const adicionarPaciente = (paciente) => {
    setPacientes(prev => [...prev, paciente]);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="CadastrarPaciente">
          {(props) => <CadastrarPaciente {...props} adicionarPaciente={adicionarPaciente} />}
        </Stack.Screen>
        <Stack.Screen name="PacientesCadastrados">
          {(props) => <PacientesCadastrados {...props} pacientes={pacientes} />}
        </Stack.Screen>
        <Stack.Screen name="DetalhesPaciente" component={DetalhesPaciente} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: '#A8D5A1',
    justifyContent: 'center',
    alignItems: 'center'
  },
  homeContainer: {
    flex: 1,
    backgroundColor: '#A8D5A1',
    alignItems: 'center',
    paddingTop: 60
  },
  logo: {
    width: 300,
    height: 300,
    resizeMode: 'contain'
  },
  logoSmall: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
    marginBottom: 10
  },
  questionText: {
    fontSize: 18,
    color: 'rgba(12, 65, 9, 1)',
    fontWeight: 'bold',
    marginTop: -30,
    marginBottom: 20
  },
  buttonsContainer: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 30,
    justifyContent: 'center'
  },
  iconButton: {
    padding: 15,
    alignItems: 'center',
    width: 150,
    elevation: 3
  },
  iconImageLarge: {
    width: 80,
    height: 70,
    marginBottom: 10,
    resizeMode: 'contain'
  },
  buttonText: {
    color: '#555',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  card: {
    backgroundColor: 'rgba(14, 62, 23, 0.3)',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    marginBottom: 20,
    marginTop: -60
  },
  formTitle: {
    fontSize: 18,
    color: 'rgba(241, 241, 241, 1)',
    fontWeight: 'bold',
    marginBottom: 15,
    alignSelf: 'center'
  },
  input: {
    backgroundColor: '#F0F0F0',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  inputHalf: {
    backgroundColor: '#F0F0F0',
    borderRadius: 10,
    width: '48%',
    padding: 10,
  },
  pickerContainer: {
    backgroundColor: '#F0F0F0',
    borderRadius: 10,
    width: '48%',
    padding: 0,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  picker: {
    backgroundColor: '#F0F0F0',
    height: 45,
    width: '100%',
    color: '#333',
  },
  saveButton: {
    backgroundColor: 'rgba(14, 62, 23, 0.3)',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 50,
    elevation: 3,
    marginBottom: 10
  },
  saveButtonText: {
    color: 'white',
    fontWeight: 'bold'
  },
  voltar: {
    color: 'white',
    marginTop: 10,
    textDecorationLine: 'underline'
  },
  pacienteItem: {
    backgroundColor: '#A8D5A1',
    padding: 10,
    borderRadius: 10,
    marginVertical: 5
  },
  pacienteText: {
    color: '#222'
  },
  infoText: {
    color: 'white',
    fontSize: 16,
    marginBottom: 5
  }
});