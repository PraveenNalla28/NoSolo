import { useEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const LOOP_MS = 2800;
const FADE_MS = 450;

type CreatorPhotoLoopProps = {
  photos: string[];
  isActive?: boolean;
};

export function CreatorPhotoLoop({
  photos,
  isActive = false,
}: CreatorPhotoLoopProps) {
  const [index, setIndex] = useState(0);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  useEffect(() => {
    if (!isActive) {
      setIndex(0);
      opacity.value = 1;
      return;
    }

    if (photos.length <= 1) return;

    const interval = setInterval(() => {
      opacity.value = withTiming(0, { duration: FADE_MS });
      setTimeout(() => {
        setIndex((current) => (current + 1) % photos.length);
        opacity.value = withTiming(1, { duration: FADE_MS });
      }, FADE_MS);
    }, LOOP_MS);

    return () => clearInterval(interval);
  }, [isActive, photos.length, opacity]);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.imageWrap, animatedStyle]}>
        <Image
          source={{ uri: photos[index] }}
          style={styles.image}
          resizeMode="cover"
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageWrap: {
    ...StyleSheet.absoluteFillObject,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
