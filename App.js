import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

// --- MÀN HÌNH 1: HOME [cite: 2, 7, 8] ---
function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Nút Login chuyển sang màn hình Login */}
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => navigation.navigate('Login')}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      {/* Nút Register chuyển sang màn hình Register */}
      <TouchableOpacity 
        style={[styles.button, { marginTop: 15 }]} 
        onPress={() => navigation.navigate('Register')}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>
      
      {/* Nút xem Task 2 (List API) */}
      <TouchableOpacity 
        style={[styles.button, { marginTop: 40, backgroundColor: 'green' }]} 
        onPress={() => navigation.navigate('Task2')}>
        <Text style={styles.buttonText}>Xem Task 2 (List)</Text>
      </TouchableOpacity>
    </View>
  );
}

// --- MÀN HÌNH 2: LOGIN [cite: 3, 9] ---
function LoginScreen({ navigation }) {
  return (
    <View style={styles.formContainer}>
      <Text style={styles.label}>Email</Text>
      <TextInput placeholder="Enter your email address" style={styles.input} />
      
      <Text style={styles.label}>Password</Text>
      <TextInput placeholder="Enter your password" secureTextEntry={true} style={styles.input} />

      <TouchableOpacity 
        style={styles.button}
        // Chuyển sang Profile với thông báo "Successfully logged in"
        onPress={() => navigation.navigate('Profile', { msg: 'Successfully logged in' })}>
        <Text style={styles.buttonText}>Sign in</Text>
      </TouchableOpacity>
    </View>
  );
}

// --- MÀN HÌNH 3: REGISTER [cite: 4, 10] ---
function RegisterScreen({ navigation }) {
  return (
    <View style={styles.formContainer}>
      <Text style={styles.label}>Email</Text>
      <TextInput placeholder="Enter your email address" style={styles.input} />

      <Text style={styles.label}>Password</Text>
      <TextInput placeholder="Enter your password" secureTextEntry={true} style={styles.input} />

      <Text style={styles.label}>Confirm Password</Text>
      <TextInput placeholder="Enter your password again" secureTextEntry={true} style={styles.input} />

      <TouchableOpacity 
        style={styles.button}
        // Chuyển sang Profile với thông báo "Successfully registered and logged in"
        onPress={() => navigation.navigate('Profile', { msg: 'Successfully registered and logged in' })}>
        <Text style={styles.buttonText}>Sign up</Text>
      </TouchableOpacity>
    </View>
  );
}

// --- MÀN HÌNH 4: PROFILE [cite: 5] ---
function ProfileScreen({ route }) {
  const { msg } = route.params; 
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 18, color: 'gray', textAlign: 'center' }}>{msg}</Text>
    </View>
  );
}

// --- MÀN HÌNH 5: TASK 2 (API LIST)  ---
function Task2ListScreen() {
  const [data, setData] = useState([]); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Lấy dữ liệu từ API giả
    fetch('https://jsonplaceholder.typicode.com/todos') 
      .then((response) => response.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((error) => console.error(error));
  }, []);

  // Giao diện từng dòng giống hình mẫu [cite: 33-55]
  const renderItem = ({ item }) => (
    <View style={styles.itemBox}>
      <Text>User id: {item.userId}</Text>
      <Text>Id: {item.id}</Text>
      <Text>Title: {item.title}</Text>
      <Text>Completed: {String(item.completed)}</Text>
    </View>
  );

  return (
    <View style={styles.listContainer}>
      {loading ? (
        <ActivityIndicator size="large" color="blue" />
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

// --- CẤU HÌNH ĐIỀU HƯỚNG ---
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Task2" component={Task2ListScreen} options={{title: 'User List'}}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --- STYLES (TRANG TRÍ) ---
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  formContainer: { flex: 1, padding: 30, justifyContent: 'center', backgroundColor: '#fff' },
  listContainer: { flex: 1, padding: 10, backgroundColor: '#f9f9f9' },
  
  label: { color: 'purple', fontWeight: 'bold', marginTop: 15, marginBottom: 5 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 10, marginBottom: 5 },
  
  button: { 
    backgroundColor: '#30009C', // Màu tím đậm giống hình mẫu
    padding: 15, 
    borderRadius: 20, 
    alignItems: 'center',
    width: 200,
    alignSelf: 'center',
    marginTop: 20 
  },
  buttonText: { color: 'white', fontWeight: 'bold' },

  itemBox: {
    backgroundColor: '#DEB887', // Màu nâu nhạt giống hình Task 2
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'black',
  },
});