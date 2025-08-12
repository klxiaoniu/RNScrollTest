/* eslint-disable react-native/no-inline-styles */

import { useCallback, useMemo, useRef, useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

function App() {
  const content = useMemo(() => Array.from({ length: 50 }, (_, i) => i), []);

  const [isRefreshing, setIsRefreshing] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const [outerScrollY, setOuterScrollY] = useState(0);

  const refresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 2000);
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        style={{ flex: 1 }}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={refresh} />
        }
        onScroll={event => {
          setOuterScrollY(event.nativeEvent.contentOffset.y);
        }}
        // scrollEnabled={false}
        // pointerEvents="box-none"
      >
        <View
          style={{ backgroundColor: 'green', height: 150, width: '100%' }}
        />

        <ScrollView
          style={{ width: '100%', height: 600 }}
          nestedScrollEnabled
          onScroll={event => {
            const { contentOffset } = event.nativeEvent;
            if (contentOffset.y > 0 && outerScrollY === 0) {
              scrollViewRef.current?.scrollTo({ y: 1, animated: false });
              // scrollViewRef.current?.setNativeProps({
              //   contentOffset: { y: 1, x: 0 },
              // });
            }
          }}
          // pointerEvents="auto"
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
        <View style={{ backgroundColor: 'blue', height: 400, width: '100%' }} />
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
