import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

function getTreeStage(days: number) {
  if (days < 10) return 1;
  if (days < 30) return 2;
  return 3;
}

export default function HomePoP() {
  const [diasAtivos, setDiasAtivos] = useState(23);
  const [ativoHoje, setAtivoHoje] = useState(true);

  const stage = getTreeStage(diasAtivos);

  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(1);

  useEffect(() => {
    scale.value = withTiming(0.8 + stage * 0.15, { duration: 600 });
    opacity.value = withTiming(ativoHoje ? 1 : 0.4, { duration: 600 });
  }, [stage, ativoHoje]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const treeSource =
    stage === 1
      ? require('../../assets/tree/tree_stage_1.png')
      : stage === 2
      ? require('../../assets/tree/tree_stage_2.png')
      : require('../../assets/tree/tree_stage_3.png');

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Prova de Presença (PoP)</Text>
      <Text style={styles.reward}>+ 1 HUM</Text>

      <View style={styles.treeWrapper}>
        <Animated.View style={animatedStyle}>
          <Image source={treeSource} style={styles.treeImage} />
        </Animated.View>
      </View>

      <Text style={styles.cycle}>{diasAtivos} / 60 Dias</Text>

      <View style={styles.actionsRow}>
        <Pressable
          style={styles.smallButton}
          onPress={() => {
            setDiasAtivos(diasAtivos + 1);
            setAtivoHoje(true);
          }}
        >
          <Text style={styles.smallButtonText}>✔ Check-In Diário</Text>
        </Pressable>

        <Pressable
          style={styles.smallButton}
          onPress={() => setAtivoHoje(false)}
        >
          <Text style={styles.smallButtonText}>❌ Falhei Hoje</Text>
        </Pressable>
      </View>

      <Pressable style={styles.largeButton}>
        <Text style={styles.largeButtonText}>👜 Loja Boosters</Text>
      </Pressable>

      <View style={styles.footerInfo}>
        <Text style={styles.footerText}>💰 2.35 HUM</Text>
        <Text style={styles.footerText}>🤝 Convites 2</Text>
      </View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0b0b',
    padding: 24,
    alignItems: 'center',
  },
  header: {
    marginTop: 40,
    fontSize: 20,
    fontWeight: '600',
    color: '#d4af37',
    marginBottom: 12,
  },
  reward: {
    fontSize: 22,
    color: '#ffffff',
    marginBottom: 20,
  },
  treeWrapper: {
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 2,
    borderColor: '#d4af37',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  treeImage: {
    width: 160,
    height: 160,
    resizeMode: 'contain',
  },
  cycle: {
    fontSize: 18,
    color: '#ffffff',
    marginBottom: 24,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  smallButton: {
    borderWidth: 1,
    borderColor: '#d4af37',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  smallButtonText: {
    color: '#d4af37',
    fontSize: 14,
  },
  largeButton: {
    borderWidth: 1,
    borderColor: '#d4af37',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 26,
    marginBottom: 24,
  },
  largeButtonText: {
    color: '#d4af37',
    fontSize: 16,
    fontWeight: '600',
  },
  footerInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 'auto',
    paddingBottom: 20,
  },
  footerText: {
    color: '#ffffff',
    fontSize: 14,
  },
});
