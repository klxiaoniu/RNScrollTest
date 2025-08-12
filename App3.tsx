/* eslint-disable react-native/no-inline-styles */

import { useCallback, useMemo, useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

function App() {
  const content = useMemo(() => Array.from({ length: 50 }, (_, i) => i), []);

  const [refreshEnabled, setRefreshEnabled] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetY = event.nativeEvent.contentOffset.y;
      // console.log('offsetY:', offsetY);
      setRefreshEnabled(offsetY <= 0);
    },
    [],
  );

  useCallback(() => {
    console.log('refreshEnabled:', refreshEnabled);
  }, [refreshEnabled]);

  const refresh = useCallback(() => {
    if (!refreshEnabled) return;
    console.log('refreshing...');
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 2000);
  }, [refreshEnabled]);

  return (
    <View style={styles.container}>
      <ScrollView
        style={{ flex: 1 }}
        refreshControl={
          <RefreshControl
            enabled={refreshEnabled}
            refreshing={isRefreshing}
            onRefresh={refresh}
          />
        }
      >
        <View
          style={{ backgroundColor: 'green', height: 150, width: '100%' }}
        />

        <ScrollView
          style={{ width: '100%', height: 600 }}
          nestedScrollEnabled
          onScroll={onScroll}
        >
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
