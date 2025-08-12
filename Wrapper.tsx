import { SafeAreaView, StyleSheet } from 'react-native';
import App from './App';

export default function Wrapper() {
  return (
    <SafeAreaView style={styles.container}>
      <App />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
