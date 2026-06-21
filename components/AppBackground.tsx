import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, StyleSheet, View } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { colors } from '@/constants/theme';

const { width, height } = Dimensions.get('window');

export function AppBackground() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient
        colors={[
          colors.backgroundBaseTop,
          colors.backgroundBaseMid,
          colors.backgroundBaseBottom,
        ]}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />

      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient
            id="leftGlow"
            cx="0"
            cy="0"
            rx="95%"
            ry="62%"
          >
            <Stop offset="0%" stopColor={colors.glowLeft} stopOpacity={0.72} />
            <Stop offset="45%" stopColor="#9BB838" stopOpacity={0.28} />
            <Stop offset="100%" stopColor="#9BB838" stopOpacity={0} />
          </RadialGradient>

          <RadialGradient
            id="rightGlow"
            cx="100%"
            cy="0"
            rx="90%"
            ry="58%"
          >
            <Stop offset="0%" stopColor={colors.glowRight} stopOpacity={0.58} />
            <Stop offset="50%" stopColor="#3E4F34" stopOpacity={0.22} />
            <Stop offset="100%" stopColor="#3E4F34" stopOpacity={0} />
          </RadialGradient>
        </Defs>

        <Rect width="100%" height="100%" fill="url(#leftGlow)" />
        <Rect width="100%" height="100%" fill="url(#rightGlow)" />
      </Svg>

      <LinearGradient
        colors={['transparent', 'rgba(0, 0, 0, 0.18)', 'rgba(0, 0, 0, 0.55)']}
        locations={[0.35, 0.72, 1]}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}
