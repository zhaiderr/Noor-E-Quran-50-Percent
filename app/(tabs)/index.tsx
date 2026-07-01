import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import * as Notifications from 'expo-notifications';
import { Magnetometer } from 'expo-sensors';
import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Dimensions, FlatList,
  SafeAreaView,
  ScrollView,
  Share,
  StatusBar,
  StyleSheet,
  Text, TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');
const LIGHT_GREEN = '#107050';
const GOLD = '#B68D40';

// Notification Setup
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// --- FULL DATA ---
const PRAYER_TIMES = [
  { id: '1', n: 'Fajr', t: '05:12 AM' }, { id: '2', n: 'Dhuhr', t: '12:30 PM' },
  { id: '3', n: 'Asr', t: '03:45 PM' }, { id: '4', n: 'Maghrib', t: '06:10 PM' }, { id: '5', n: 'Isha', t: '07:45 PM' }
];

const SURAHS = [
  { id: '1', name: 'Al-Fatiha', eng: 'The Opening', url: 'https://download.quranicaudio.com/quran/mishary_rashid_al_afasy/001.mp3' },
  { id: '36', name: 'Ya-Sin', eng: 'Heart of Quran', url: 'https://download.quranicaudio.com/quran/mishary_rashid_al_afasy/036.mp3' },
  { id: '67', name: 'Al-Mulk', eng: 'The Protection', url: 'https://download.quranicaudio.com/quran/mishary_rashid_al_afasy/067.mp3' }
];

const DUAS_DATA = [
  { id: '1', title: 'Morning Adhkar', arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ', translation: 'We have entered a new day and with it all dominion is Allah\'s.' },
  { id: '2', title: 'For Parents', arabic: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا', translation: 'My Lord, have mercy upon them as they brought me up when I was small.' }
];

const HIJRI_MONTHS = [
  { id: 0, name: 'Muharram', days: 29 }, { id: 1, name: 'Safar', days: 29 },
  { id: 2, name: 'Rabi Al-Awwal', days: 30 }, { id: 3, name: 'Rabi Al-Thani', days: 30 },
  { id: 4, name: 'Jumada Al-Ula', days: 30 }, { id: 5, name: 'Jumada Al-Akhirah', days: 29 },
  { id: 6, name: 'Rajab', days: 30 }, { id: 7, name: 'Sha’ban', days: 30 },
  { id: 8, name: 'Ramadan', days: 29 }, { id: 9, name: 'Shawwal', days: 30 },
  { id: 10, name: 'Dhu Al-Qi’dah', days: 29 }, { id: 11, name: 'Dhu Al-Hijjah', days: 29 }
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentModule, setCurrentModule] = useState('Home');
  const [heading, setHeading] = useState(0);
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  useEffect(() => {
    // 1. Permissions
    (async () => {
      await Notifications.requestPermissionsAsync();
      await Audio.setAudioModeAsync({ playsInSilentModeIOS: true, staysActiveInBackground: true });
    })();

    // 2. Qibla Listener
    const sub = Magnetometer.addListener(data => {
      let angle = Math.atan2(data.y, data.x) * (180 / Math.PI);
      setHeading(Math.round(angle < 0 ? angle + 360 : angle));
    });

    return () => {
      sub.remove();
      if (sound) sound.unloadAsync();
    };
  }, [sound]);

  // --- LOGIC ---
  const handleNotify = async (title: string, body: string) => {
    await Notifications.scheduleNotificationAsync({
      content: { title, body: `Time for ${body}` },
      trigger: null,
    });
    Alert.alert("Notification Set", `Reminder for ${body} activated.`);
  };

  const playRecitation = async (url: string) => {
    try {
      if (sound) await sound.unloadAsync();
      const { sound: newSound } = await Audio.Sound.createAsync({ uri: url }, { shouldPlay: true });
      setSound(newSound);
    } catch (e) {
      Alert.alert("Error", "Could not play audio.");
    }
  };

  if (!isLoggedIn) {
    return (
      <View style={styles.loginContainer}>
        <View style={styles.loginCard}>
          <Ionicons name="sunny" size={60} color={GOLD} />
          <Text style={[styles.loginTitle, { color: LIGHT_GREEN }]}>Noor-e-Quran</Text>
          <TouchableOpacity style={[styles.glassButton, { backgroundColor: LIGHT_GREEN }]} onPress={() => setIsLoggedIn(true)}>
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#FBF9F6' }}>
      {currentModule === 'Home' && <HomeScreen setModule={setCurrentModule} onNotify={handleNotify} />}
      {currentModule === 'Quran' && <QuranScreen onBack={() => setCurrentModule('Home')} onPlay={playRecitation} />}
      {currentModule === 'Prayer' && <PrayerScreen onBack={() => setCurrentModule('Home')} onNotify={handleNotify} />}
      {currentModule === 'Qibla' && <QiblaScreen onBack={() => setCurrentModule('Home')} heading={heading} />}
      {currentModule === 'Calendar' && <CalendarScreen onBack={() => setCurrentModule('Home')} />}
      {currentModule === 'Tasbeeh' && <TasbeehView onBack={() => setCurrentModule('Home')} />}
      {currentModule === 'Duas' && <DuaScreen onBack={() => setCurrentModule('Home')} />}
    </View>
  );
}

// --- SCREENS ---

function HomeScreen({ setModule, onNotify }: any) {
  const QUICK_DHIKR = [
    { id: 1, text: 'SubhanAllah', arabic: 'سُبْحَانَ ٱللَّٰهِ', color: '#107050', target: 33 },
    { id: 2, text: 'Alhamdulillah', arabic: 'ٱلْحَمْدُ لِلَّٰهِ', color: '#2D5A27', target: 33 },
    { id: 3, text: 'Allahuakbar', arabic: 'ٱللَّٰهُ أَكْبَرُ', color: '#B68D40', target: 33 },
  ];

  const [tasbeehCounts, setTasbeehCounts] = useState<{ [key: number]: number }>({ 1: 0, 2: 0, 3: 0 });
  const scaleAnims = useRef<{ [key: number]: Animated.Value }>({
    1: new Animated.Value(1),
    2: new Animated.Value(1),
    3: new Animated.Value(1),
  }).current;

  const handleTasbeehTap = (dhikrId: number) => {
    setTasbeehCounts(prev => ({ ...prev, [dhikrId]: prev[dhikrId] + 1 }));

    // Scale animation
    Animated.sequence([
      Animated.timing(scaleAnims[dhikrId], { toValue: 1.05, duration: 100, useNativeDriver: true }),
      Animated.timing(scaleAnims[dhikrId], { toValue: 1, duration: 100, useNativeDriver: true })
    ]).start();
  };

  const handleTasbeehReset = (dhikrId: number) => {
    setTasbeehCounts(prev => ({ ...prev, [dhikrId]: 0 }));
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="light-content" />
      <View style={[styles.curvedHeader, { backgroundColor: LIGHT_GREEN }]}>
        <SafeAreaView>
          <Text style={styles.greetText}>Assalamu Alaikum, Brother</Text>
          <View style={styles.glassHeroCard}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={styles.ayahLabel}>DAILY AYAH</Text>
              <TouchableOpacity onPress={() => Share.share({ message: "Indeed, with hardship comes ease." })}>
                <Ionicons name="share-social" size={20} color="white" />
              </TouchableOpacity>
            </View>
            <Text style={styles.arabicHeroSmall}>إِنَّ مَعَ الْعُسْرِ يُسْرًا</Text>
            <Text style={styles.englishHeroSmall}>"Indeed, with hardship [will be] ease."</Text>
          </View>
        </SafeAreaView>
      </View>
      <ScrollView style={styles.scrollArea}>
        <View style={styles.uniqueGrid}>
          <ServiceBox title="Quran" icon="book" col={LIGHT_GREEN} onPress={() => setModule('Quran')} />
          <ServiceBox title="Prayer" icon="time" col="#2D5A27" onPress={() => setModule('Prayer')} />
          <ServiceBox title="Qibla" icon="compass" col={GOLD} onPress={() => setModule('Qibla')} />
          <ServiceBox title="Calendar" icon="calendar" col="#8B7355" onPress={() => setModule('Calendar')} />
          <ServiceBox title="Duas" icon="heart" col={LIGHT_GREEN} onPress={() => setModule('Duas')} />
          <ServiceBox title="Tasbeeh" icon="finger-print" col={GOLD} onPress={() => setModule('Tasbeeh')} />
        </View>

        {/* Quick Tasbeeh Counter */}
        <View style={styles.quickTasbeehContainer}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
            <Text style={styles.quickTasbeehTitle}>Quick Tasbeeh</Text>
            <TouchableOpacity onPress={() => setModule('Tasbeeh')}>
              <Text style={[styles.viewAllText, { color: GOLD }]}>View All →</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.quickDhikrGrid}>
            {QUICK_DHIKR.map(dhikr => (
              <Animated.View
                key={dhikr.id}
                style={[
                  styles.quickDhikrCard,
                  { transform: [{ scale: scaleAnims[dhikr.id] }] }
                ]}
              >
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => handleTasbeehTap(dhikr.id)}
                  style={{ flex: 1 }}
                >
                  <Text style={[styles.quickDhikrArabic, { color: dhikr.color }]}>{dhikr.arabic}</Text>
                  <Text style={styles.quickDhikrEnglish}>{dhikr.text}</Text>
                  <View style={styles.quickCountContainer}>
                    <Text style={[styles.quickCountNumber, { color: dhikr.color }]}>
                      {tasbeehCounts[dhikr.id]}
                    </Text>
                    <Text style={styles.quickCountTarget}>/ {dhikr.target}</Text>
                  </View>
                  {tasbeehCounts[dhikr.id] === dhikr.target && (
                    <View style={[styles.completeBadge, { backgroundColor: `${dhikr.color}20` }]}>
                      <Ionicons name="checkmark-circle" size={14} color={dhikr.color} />
                      <Text style={[styles.completeText, { color: dhikr.color }]}>Complete!</Text>
                    </View>
                  )}
                </TouchableOpacity>
                {tasbeehCounts[dhikr.id] > 0 && (
                  <TouchableOpacity
                    style={styles.quickResetButton}
                    onPress={() => handleTasbeehReset(dhikr.id)}
                  >
                    <Ionicons name="refresh" size={16} color="#999" />
                  </TouchableOpacity>
                )}
              </Animated.View>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.fixedEventCard} onPress={() => onNotify("Event", "Isra wal Mi'raj")}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={[styles.eventLabel, { color: LIGHT_GREEN }]}>UPCOMING EVENT</Text>
            <Ionicons name="notifications-circle" size={24} color={GOLD} />
          </View>
          <Text style={styles.eventText}>Isra wal Mi'raj (Tonight) - Tap to Notify</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function QuranScreen({ onBack, onPlay }: any) {
  return (
    <SafeAreaView style={styles.modulePage}>
      <Header onBack={onBack} title="Recitation" />
      <FlatList data={SURAHS} keyExtractor={item => item.id} renderItem={({ item }) => (
        <TouchableOpacity style={styles.premiumListCard} onPress={() => onPlay(item.url)}>
          <View style={styles.surahNumber}><Text style={{ color: 'white' }}>{item.id}</Text></View>
          <View style={{ flex: 1, marginLeft: 15 }}><Text style={styles.listTitle}>{item.name}</Text><Text style={{ color: '#999' }}>{item.eng}</Text></View>
          <Ionicons name="play-circle" size={32} color={LIGHT_GREEN} />
        </TouchableOpacity>
      )} />
    </SafeAreaView>
  );
}

function PrayerScreen({ onBack, onNotify }: any) {
  return (
    <SafeAreaView style={styles.modulePage}>
      <Header onBack={onBack} title="Prayer Times" />
      <FlatList data={PRAYER_TIMES} keyExtractor={item => item.id} renderItem={({ item }) => (
        <View style={styles.premiumListCard}>
          <Text style={styles.listTitle}>{item.n}</Text>
          <Text style={{ flex: 1, textAlign: 'right', fontWeight: 'bold', color: GOLD }}>{item.t}</Text>
          <TouchableOpacity onPress={() => onNotify("Prayer", item.n)}>
            <Ionicons name="notifications" size={24} color={LIGHT_GREEN} style={{ marginLeft: 15 }} />
          </TouchableOpacity>
        </View>
      )} />
    </SafeAreaView>
  );
}

function DuaScreen({ onBack }: any) {
  return (
    <SafeAreaView style={styles.modulePage}>
      <Header onBack={onBack} title="Duas" />
      <FlatList data={DUAS_DATA} keyExtractor={item => item.id} renderItem={({ item }) => (
        <View style={[styles.premiumListCard, { flexDirection: 'column', alignItems: 'flex-start' }]}>
          <Text style={[styles.listTitle, { color: GOLD }]}>{item.title}</Text>
          <Text style={styles.arabicTextLarge}>{item.arabic}</Text>
          <Text style={styles.translationText}>{item.translation}</Text>
        </View>
      )} />
    </SafeAreaView>
  );
}

function CalendarScreen({ onBack }: any) {
  const [idx, setIdx] = useState(8);
  const cur = HIJRI_MONTHS[idx];
  return (
    <SafeAreaView style={styles.modulePage}>
      <Header onBack={onBack} title="Calendar" />
      <View style={styles.monthSwitcher}>
        <TouchableOpacity onPress={() => setIdx(Math.max(0, idx - 1))}><Ionicons name="chevron-back" size={30} color={LIGHT_GREEN} /></TouchableOpacity>
        <Text style={styles.activeMonthName}>{cur.name} 1447</Text>
        <TouchableOpacity onPress={() => setIdx(Math.min(11, idx + 1))}><Ionicons name="chevron-forward" size={30} color={LIGHT_GREEN} /></TouchableOpacity>
      </View>
      <View style={styles.calendarGrid}>
        {[...Array(cur.days)].map((_, i) => (
          <View key={i} style={styles.dateSquare}><Text>{i + 1}</Text></View>
        ))}
      </View>
    </SafeAreaView>
  );
}

function QiblaScreen({ onBack, heading }: any) {
  return (
    <SafeAreaView style={styles.modulePage}>
      <Header onBack={onBack} title="Qibla" />
      <View style={styles.centerWrap}>
        <View style={[styles.compassBox, { transform: [{ rotate: `${360 - heading}deg` }] }]}>
          <Ionicons name="navigate" size={80} color={LIGHT_GREEN} />
        </View>
        <Text style={styles.bigDegree}>{heading}°</Text>
      </View>
    </SafeAreaView>
  );
}

function TasbeehView({ onBack }: any) {
  const DHIKR_OPTIONS = [
    { id: 1, text: 'SubhanAllah', arabic: 'سُبْحَانَ ٱللَّٰهِ', color: '#107050', target: 33 },
    { id: 2, text: 'Alhamdulillah', arabic: 'ٱلْحَمْدُ لِلَّٰهِ', color: '#2D5A27', target: 33 },
    { id: 3, text: 'Allahuakbar', arabic: 'ٱللَّٰهُ أَكْبَرُ', color: '#B68D40', target: 33 },
    { id: 4, text: 'La ilaha illallah', arabic: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ', color: '#8B7355', target: 100 }
  ];

  const [counts, setCounts] = useState<{ [key: number]: number }>({ 1: 0, 2: 0, 3: 0, 4: 0 });
  const [selectedDhikr, setSelectedDhikr] = useState(DHIKR_OPTIONS[0]);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const beadRotate = useRef(new Animated.Value(0)).current;

  const currentCount = counts[selectedDhikr.id];

  // Sync bead rotation when switching dhikr
  useEffect(() => {
    beadRotate.setValue(currentCount);
  }, [selectedDhikr.id]);

  const handleTap = () => {
    console.log('Tap detected! Current count:', currentCount);
    const newCount = currentCount + 1;
    console.log('New count will be:', newCount);
    setCounts(prev => {
      const updated = { ...prev, [selectedDhikr.id]: newCount };
      console.log('Updated counts:', updated);
      return updated;
    });

    // Scale animation
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 1.1, duration: 100, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true })
    ]).start();

    // Bead rotation
    Animated.timing(beadRotate, {
      toValue: newCount,
      duration: 300,
      useNativeDriver: true
    }).start();
  };

  const handleReset = () => {
    setCounts(prev => ({ ...prev, [selectedDhikr.id]: 0 }));
    Animated.timing(beadRotate, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true
    }).start();
  };

  const spin = beadRotate.interpolate({
    inputRange: [0, selectedDhikr.target],
    outputRange: ['0deg', '360deg']
  });

  const progress = (currentCount / selectedDhikr.target) * 100;

  return (
    <SafeAreaView style={styles.modulePage}>
      <Header onBack={onBack} title="Tasbeeh Counter" />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Dhikr Selection */}
        <View style={styles.dhikrSelectionContainer}>
          <Text style={styles.dhikrSelectionTitle}>Select Dhikr</Text>
          <View style={styles.dhikrOptionsGrid}>
            {DHIKR_OPTIONS.map(option => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.dhikrOptionCard,
                  selectedDhikr.id === option.id && {
                    borderColor: option.color,
                    borderWidth: 3,
                    backgroundColor: `${option.color}10`
                  }
                ]}
                onPress={() => {
                  // Select this dhikr
                  setSelectedDhikr(option);
                  // Increment its counter
                  setCounts(prev => ({ ...prev, [option.id]: prev[option.id] + 1 }));
                  // Trigger animations
                  Animated.sequence([
                    Animated.timing(scaleAnim, { toValue: 1.1, duration: 100, useNativeDriver: true }),
                    Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true })
                  ]).start();
                }}
              >
                <Text style={[styles.dhikrArabicText, { color: option.color }]}>{option.arabic}</Text>
                <Text style={styles.dhikrEnglishText}>{option.text}</Text>
                <View style={styles.dhikrCountBadge}>
                  <Text style={[styles.dhikrCountText, { color: option.color }]}>
                    {counts[option.id]}/{option.target}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Main Counter */}
        <View style={styles.tasbeehMainContainer}>
          <View style={[styles.progressRing, { borderColor: selectedDhikr.color }]}>
            <View style={[styles.progressFill, {
              borderColor: selectedDhikr.color,
              borderTopWidth: progress > 0 ? 8 : 0,
              borderRightWidth: progress > 25 ? 8 : 0,
              borderBottomWidth: progress > 50 ? 8 : 0,
              borderLeftWidth: progress > 75 ? 8 : 0,
            }]} />
          </View>

          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handleTap}
              style={[styles.modernCounterCircle, {
                backgroundColor: selectedDhikr.color,
                shadowColor: selectedDhikr.color
              }]}
            >
              <Text style={styles.modernDhikrArabic}>{selectedDhikr.arabic}</Text>
              <Text style={styles.modernDhikrEnglish}>{selectedDhikr.text}</Text>
              <Text style={styles.modernCountNumber}>{currentCount}</Text>
              <Text style={styles.modernTargetText}>of {selectedDhikr.target}</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Decorative Beads */}
          <View style={styles.beadTrackContainer} pointerEvents="none">
            <Animated.View style={[styles.rotatingTrack, { transform: [{ rotate: spin }] }]}>
              {[...Array(12)].map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.modernBead,
                    {
                      backgroundColor: selectedDhikr.color,
                      transform: [{ rotate: `${i * 30}deg` }, { translateY: -160 }]
                    }
                  ]}
                />
              ))}
            </Animated.View>
          </View>
        </View>

        {/* Milestone Indicators */}
        {currentCount > 0 && (
          <View style={styles.milestoneContainer}>
            {currentCount === selectedDhikr.target && (
              <View style={[styles.milestoneCard, { backgroundColor: `${selectedDhikr.color}20` }]}>
                <Ionicons name="checkmark-circle" size={24} color={selectedDhikr.color} />
                <Text style={[styles.milestoneText, { color: selectedDhikr.color }]}>
                  Target Completed! ✨
                </Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* Floating Reset Button */}
      <TouchableOpacity
        style={[styles.floatingResetButton, { backgroundColor: selectedDhikr.color }]}
        onPress={handleReset}
      >
        <Ionicons name="refresh" size={24} color="white" />
        <Text style={styles.floatingResetText}>Reset</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// --- SHARED UI ---
function Header({ onBack, title }: any) {
  return (
    <View style={styles.pHeader}>
      <TouchableOpacity onPress={onBack}><Ionicons name="chevron-back" size={28} color={LIGHT_GREEN} /></TouchableOpacity>
      <Text style={styles.pTitle}>{title}</Text><View style={{ width: 28 }} />
    </View>
  );
}
function ServiceBox({ title, icon, col, onPress }: any) {
  return (
    <TouchableOpacity style={styles.uCard} onPress={onPress}>
      <View style={[styles.uIconCircle, { backgroundColor: col }]}><Ionicons name={icon} size={24} color="white" /></View>
      <Text style={styles.uTitle}>{title}</Text>
    </TouchableOpacity>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  mainContainer: { flex: 1 },
  loginContainer: { flex: 1, justifyContent: 'center', padding: 25 },
  loginCard: { backgroundColor: 'white', padding: 40, borderRadius: 40, alignItems: 'center', elevation: 10 },
  loginTitle: { fontSize: 32, fontWeight: 'bold', marginBottom: 20 },
  glassButton: { padding: 18, borderRadius: 20, width: '100%', alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: 'bold' },
  curvedHeader: { height: 300, borderBottomLeftRadius: 60, borderBottomRightRadius: 60, paddingHorizontal: 25, paddingTop: 20 },
  greetText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  glassHeroCard: { backgroundColor: 'rgba(255,255,255,0.2)', marginTop: 20, borderRadius: 25, padding: 20 },
  ayahLabel: { color: 'white', fontSize: 10, fontWeight: 'bold' },
  arabicHeroSmall: { color: 'white', fontSize: 22, textAlign: 'center', marginVertical: 10 },
  englishHeroSmall: { color: 'white', textAlign: 'center', fontSize: 12, fontStyle: 'italic' },
  scrollArea: { marginTop: -40, paddingHorizontal: 20 },
  uniqueGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  uCard: { backgroundColor: 'white', width: width * 0.43, padding: 20, borderRadius: 30, marginBottom: 20, elevation: 4 },
  uIconCircle: { width: 45, height: 45, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  uTitle: { fontWeight: 'bold' },
  fixedEventCard: { backgroundColor: 'white', borderRadius: 25, padding: 20, elevation: 4, marginBottom: 20 },
  eventLabel: { fontWeight: 'bold', fontSize: 12 },
  eventText: { marginTop: 10, color: '#555' },
  modulePage: { flex: 1 },
  pHeader: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center' },
  pTitle: { fontSize: 20, fontWeight: 'bold' },
  premiumListCard: { backgroundColor: 'white', marginHorizontal: 20, marginBottom: 10, padding: 20, borderRadius: 20, flexDirection: 'row', alignItems: 'center', elevation: 2 },
  listTitle: { fontSize: 16, fontWeight: 'bold' },
  surahNumber: { width: 35, height: 35, borderRadius: 18, backgroundColor: LIGHT_GREEN, justifyContent: 'center', alignItems: 'center' },
  arabicTextLarge: { fontSize: 22, color: LIGHT_GREEN, textAlign: 'right', marginVertical: 10 },
  translationText: { color: '#777', fontStyle: 'italic' },
  monthSwitcher: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center' },
  activeMonthName: { fontSize: 18, fontWeight: 'bold', color: LIGHT_GREEN },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: 10 },
  dateSquare: { width: (width - 40) / 7, height: 40, justifyContent: 'center', alignItems: 'center' },
  centerWrap: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  compassBox: { width: 160, height: 160, borderRadius: 80, borderWidth: 2, borderColor: GOLD, justifyContent: 'center', alignItems: 'center' },
  bigDegree: { fontSize: 32, fontWeight: 'bold', marginTop: 20 },
  zenContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  mainPortal: { width: 200, height: 200, borderRadius: 100, backgroundColor: 'white', justifyContent: 'center', alignItems: 'center', elevation: 10, zIndex: 10 },
  zenDhikrText: { color: GOLD, fontWeight: 'bold' },
  zenCountText: { fontSize: 60, fontWeight: 'bold', color: LIGHT_GREEN },
  beadTrackContainer: { position: 'absolute', width: 340, height: 340 },
  rotatingTrack: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  zenBead: { position: 'absolute', width: 15, height: 15, borderRadius: 8, backgroundColor: GOLD },
  zenReset: { marginTop: 50, padding: 10 },

  // Enhanced Tasbeeh Styles
  dhikrSelectionContainer: { padding: 20, paddingTop: 10 },
  dhikrSelectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  dhikrOptionsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  dhikrOptionCard: {
    width: (width - 60) / 2,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderWidth: 2,
    borderColor: 'transparent'
  },
  dhikrArabicText: { fontSize: 20, fontWeight: 'bold', marginBottom: 5, textAlign: 'center' },
  dhikrEnglishText: { fontSize: 12, color: '#666', marginBottom: 8, textAlign: 'center' },
  dhikrCountBadge: {
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 5
  },
  dhikrCountText: { fontSize: 12, fontWeight: 'bold' },

  tasbeehMainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 30,
    minHeight: 380
  },
  progressRing: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    borderWidth: 8,
    borderColor: '#e0e0e0'
  },
  progressFill: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    transform: [{ rotate: '-90deg' }]
  },
  modernCounterCircle: {
    width: 240,
    height: 240,
    borderRadius: 120,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 15,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    zIndex: 10
  },
  modernDhikrArabic: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
    textAlign: 'center'
  },
  modernDhikrEnglish: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 15,
    textAlign: 'center'
  },
  modernCountNumber: {
    fontSize: 56,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center'
  },
  modernTargetText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 5,
    textAlign: 'center'
  },
  modernBead: {
    position: 'absolute',
    width: 18,
    height: 18,
    borderRadius: 9,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3
  },

  milestoneContainer: {
    paddingHorizontal: 20,
    marginTop: 10
  },
  milestoneCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10
  },
  milestoneText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10
  },

  floatingResetButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8
  },
  floatingResetText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8
  },

  // Quick Tasbeeh Styles
  quickTasbeehContainer: {
    backgroundColor: 'white',
    borderRadius: 25,
    padding: 20,
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4
  },
  quickTasbeehTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333'
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600'
  },
  quickDhikrGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap'
  },
  quickDhikrCard: {
    width: (width - 80) / 3,
    backgroundColor: '#f9f9f9',
    borderRadius: 15,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    minHeight: 130
  },
  quickDhikrArabic: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4
  },
  quickDhikrEnglish: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8
  },
  quickCountContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'baseline',
    marginTop: 4
  },
  quickCountNumber: {
    fontSize: 24,
    fontWeight: 'bold'
  },
  quickCountTarget: {
    fontSize: 14,
    color: '#999',
    marginLeft: 2
  },
  completeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 10
  },
  completeText: {
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4
  },
  quickResetButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    padding: 4
  }
});