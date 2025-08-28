import React, { useRef, useState } from 'react';
import { View, FlatList, Dimensions, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import Slide from '../components/Slide';
import PagerDots from '../components/PagerDots';
import Button from '../components/Button';
import { colors, spacing } from '../ui/theme';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    key: '1',
    image: require('../../assets/images/onboarding1.png'),
    title: 'Watch on any device',
    subtitle: 'Stream on your phone, tablet, laptop and TV without paying more',
  },
  {
    key: '2',
    image: require('../../assets/images/onboarding2.png'),
    title: '3, 2, 1,… download!',
    subtitle: 'Always have something to watch offline.',
  },
  {
    key: '3',
    image: require('../../assets/images/onboarding3.png'),
    title: 'No pesky contracts.',
    subtitle: 'Cancel anytime.',
  },
];

export default function OnboardingScreen() {
  const navigation = useNavigation();
  const listRef = useRef(null);
  const [index, setIndex] = useState(0);

  const goNext = () => {
    const lastIndex = SLIDES.length - 1; 
    if (index < lastIndex) {
      listRef.current?.scrollToIndex({ index: index + 1, animated: true });
    } else {
      navigation.navigate('Signup');
    }
  };

  return (
    <View style={styles.root}>
      <Header />
      <FlatList
      ref={listRef}
      data={SLIDES}
      keyExtractor={(item) => item.key}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => {
        const { key, ...slideProps } = item;  
        return (
          <View style={{ width }}>
            <Slide {...slideProps} />
          </View>
        );
      }}
      onScroll={(e) => {
        const x = e.nativeEvent.contentOffset.x;
        const newIndex = Math.round(x / width);
        if (newIndex !== index) setIndex(newIndex);
      }}
      scrollEventThrottle={16}
    />
      <View style={styles.footer}>
        <PagerDots count={SLIDES.length} index={index} />
        <Button title={index === SLIDES.length - 1 ? 'GET STARTED' : 'NEXT'} onPress={goNext} style={styles.nextBtn} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.black },
  footer: { paddingHorizontal: spacing(5), paddingBottom: spacing(6), gap: spacing(3) },
  nextBtn: { marginTop: spacing(2) },
});