/* eslint-disable react-native/no-inline-styles */

import { useCallback, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  GestureHandlerRootView,
  RefreshControl,
  ScrollView,
} from 'react-native-gesture-handler';

function App() {
  const content = useMemo(() => Array.from({ length: 50 }, (_, i) => i), []);

  const [isRefreshing, setIsRefreshing] = useState(false);

  const refresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 2000);
  }, []);

  return (
    <GestureHandlerRootView style={styles.container}>
      <ScrollView
        style={{ flex: 1 }}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={refresh} />
        }
      >
        <View
          style={{ backgroundColor: 'green', height: 150, width: '100%' }}
        />

        <ScrollView style={{ width: '100%', height: 600 }} nestedScrollEnabled>
          {content.map(item => (
            <View
              key={item}
              style={{
                width: '100%',
                padding: 10,
                borderColor: 'black',
                borderWidth: 1,
              }}
            >
              <Text>{item}</Text>
            </View>
          ))}
        </ScrollView>
        {/* <View style={{ backgroundColor: 'blue', height: 400, width: '100%' }} /> */}
      </ScrollView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
