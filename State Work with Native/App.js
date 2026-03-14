import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import User from './screen/User';
import Counter from './screen/Counter';
import ImageStack from './screen/ImageStack';
import Blinkit from './screen/Blinkit';
export default function App() {
  return (
    <ScrollView >

      <User />
      <Counter />
      <ImageStack />
      <Blinkit/>
      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
