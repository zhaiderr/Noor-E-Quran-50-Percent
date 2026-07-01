import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const LIGHT_GREEN = '#1B4D3E';
const GOLD = '#B68D40';
const BACKGROUND = '#FDFBF7';

interface ExploreItem {
  id: string;
  titleEn: string;
  titleAr: string;
  description: string;
  icon: string;
  color: string;
  bgColor: string;
  details?: string;
  content?: string[];
}

const exploreData: ExploreItem[] = [
  {
    id: '1',
    titleEn: 'Daily Duas',
    titleAr: 'الأدعية اليومية',
    description: 'Essential supplications for daily life',
    icon: 'hands-pray',
    color: '#107050',
    bgColor: '#E8F4F0',
    details: 'Daily supplications help us connect with Allah and seek His blessings in all aspects of life.',
    content: [
      'Morning Dua: "Allahumma inni as\'aluka ilman nafiaan wa rizqan tayyiban wa amalan mutaqabbalan"',
      'Translation: O Allah, I ask You for beneficial knowledge, good provision, and accepted deeds.',
      '\nEvening Dua: "Subhanallahi wa bihamdihi subhanallahil-azeem"',
      'Translation: Glory be to Allah and praise be to Him, glory be to Allah the Greatest.',
    ],
  },
  {
    id: '2',
    titleEn: 'Hadith of the Day',
    titleAr: 'حديث اليوم',
    description: 'Authentic sayings of Prophet Muhammad',
    icon: 'book-open-page-variant',
    color: '#E85D75',
    bgColor: '#FDEEF2',
    details: 'Hadith are the recorded sayings and actions of Prophet Muhammad (peace be upon him).',
    content: [
      '"The best of you are those who have the best manners and character." - Prophet Muhammad (PBUH)',
      '\nNarrated by Abu Huraira',
      '\nThis hadith emphasizes that good character is one of the most important qualities a Muslim can possess.',
      'It guides us to treat others with kindness, patience, and respect in all our interactions.',
    ],
  },
  {
    id: '3',
    titleEn: 'Islamic History',
    titleAr: 'التاريخ الإسلامي',
    description: 'Rich history of Islam and scholars',
    icon: 'castle',
    color: '#FF9800',
    bgColor: '#FFF3E0',
    details: 'Islamic history spans over 1400 years of remarkable achievements in science, culture, and philosophy.',
    content: [
      'The Prophet Muhammad (PBUH) received revelation in 609 CE in Mecca.',
      '\nGolden Age of Islam (8th-14th centuries): Advanced mathematics, astronomy, medicine, and philosophy.',
      '\nGreat scholars like Al-Bukhari, Al-Muslim, Al-Ghazali shaped Islamic thought.',
      'The Islamic civilization made crucial contributions to world knowledge and development.',
    ],
  },
  {
    id: '4',
    titleEn: 'Prayer Guide',
    titleAr: 'دليل الصلاة',
    description: 'Step-by-step guide for Salah',
    icon: 'mosque',
    color: '#2196F3',
    bgColor: '#E3F2FD',
    details: 'Salah (prayer) is one of the five pillars of Islam and is performed five times daily.',
    content: [
      'Fajr: Before sunrise',
      'Dhuhr: Midday',
      'Asr: Late afternoon',
      'Maghrib: Just after sunset',
      'Isha: Night\n',
      'Each prayer consists of specific movements: standing, bowing, prostration, and sitting.',
      'Prayer is a direct connection between a believer and Allah Almighty.',
    ],
  },
  {
    id: '5',
    titleEn: 'Islamic Calendar',
    titleAr: 'التقويم الإسلامي',
    description: 'Important dates in the Islamic year',
    icon: 'calendar-star',
    color: GOLD,
    bgColor: '#FFF8E1',
    details: 'The Islamic calendar is lunar-based with 12 months totaling 354-355 days.',
    content: [
      'Muharram 1: Islamic New Year',
      'Muharram 9-10: Day of Ashura',
      'Rabi al-awwal 12: Birth of Prophet Muhammad (Mawlid)',
      'Rajab 27: Night of Ascension (Isra and Miraj)',
      'Sha\'ban 15: Mid-Sha\'ban (Laylat al-Baraat)',
      'Ramadan: Month of fasting and spiritual reflection',
      'Shawwal 1: Eid al-Fitr (Festival of Breaking the Fast)',
      'Dhul-Hijjah 10: Eid al-Adha (Festival of Sacrifice)',
    ],
  },
  {
    id: '6',
    titleEn: 'Quran Verse Today',
    titleAr: 'آية اليوم',
    description: 'In-depth explanation of Quranic verses',
    icon: 'book-multiple-outline',
    color: '#9C27B0',
    bgColor: '#F3E5F5',
    details: 'The Quran is the final revelation from Allah, revealed to Prophet Muhammad over 23 years.',
    content: [
      'Verse: Surah Al-Ikhlas (112:1-4)',
      '\nArabic: "Qul huwa allahu ahad, Allahu assamed, lam yalid wa lam yulad, wa lam yakun lahu kufuwan ahad"',
      '\nTranslation: "Say, "He is Allah, One. Allah, the Eternal Refuge. He neither begets nor is born, Nor is there to Him any equivalent."',
      '\nTafseer: This chapter emphasizes the absolute oneness of Allah and His unique attributes, rejecting any form of polytheism or associating partners with Allah.',
    ],
  },
];

export default function ExploreScreen() {
  const [selectedItem, setSelectedItem] = useState<ExploreItem | null>(null);

  const renderCard = (item: ExploreItem) => (
    <TouchableOpacity 
      key={item.id}
      activeOpacity={0.7}
      onPress={() => setSelectedItem(item)}
      style={styles.card}>
      <View style={[styles.cardIconContainer, { backgroundColor: item.bgColor }]}>
        <MaterialCommunityIcons size={48} color={item.color} name={item.icon as any} />
      </View>
      
      <View style={styles.cardContent}>
        <View style={styles.titleContainer}>
          <Text style={[styles.cardTitle, { color: LIGHT_GREEN }]}>{item.titleEn}</Text>
          <Text style={[styles.cardTitleArabic, { color: item.color }]}>{item.titleAr}</Text>
        </View>
        <Text style={styles.cardDescription}>{item.description}</Text>
      </View>
      
      <View style={[styles.cardArrow, { backgroundColor: item.bgColor }]}>
        <MaterialCommunityIcons size={20} color={item.color} name="chevron-right" />
      </View>
    </TouchableOpacity>
  );

  if (selectedItem) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        {/* Detail Header */}
        <TouchableOpacity 
          onPress={() => setSelectedItem(null)}
          style={styles.backButton}>
          <MaterialCommunityIcons size={24} color={LIGHT_GREEN} name="arrow-left" />
          <Text style={[styles.backText, { color: LIGHT_GREEN }]}>Back</Text>
        </TouchableOpacity>

        {/* Detail Card */}
        <View style={[styles.detailCard, { backgroundColor: selectedItem.bgColor }]}>
          <View style={styles.detailHeader}>
            <MaterialCommunityIcons size={56} color={selectedItem.color} name={selectedItem.icon as any} />
          </View>
          <Text style={[styles.detailTitle, { color: LIGHT_GREEN }]}>{selectedItem.titleEn}</Text>
          <Text style={[styles.detailTitleAr, { color: selectedItem.color }]}>{selectedItem.titleAr}</Text>
        </View>

        {/* Overview */}
        <View style={styles.overviewCard}>
          <Text style={[styles.sectionTitle, { color: LIGHT_GREEN }]}>Overview</Text>
          <Text style={styles.overviewText}>{selectedItem.details}</Text>
        </View>

        {/* Content */}
        <View style={styles.contentCard}>
          <Text style={[styles.sectionTitle, { color: LIGHT_GREEN }]}>
            {selectedItem.titleEn === 'Hadith of the Day' 
              ? 'Hadith of the Day'
              : selectedItem.titleEn === 'Quran Verse Today'
              ? 'Verse of the Day'
              : 'Details'}
          </Text>
          {selectedItem.content?.map((text, index) => (
            <Text key={index} style={styles.contentText}>{text}</Text>
          ))}
        </View>

        {/* Action Button */}
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: selectedItem.color }]}>
          <MaterialCommunityIcons size={20} color="white" name="heart" />
          <Text style={styles.actionButtonText}>Save for Later</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <MaterialCommunityIcons size={60} color={LIGHT_GREEN} name="book-open-variant" />
        <Text style={styles.logoText}>Explore Islam</Text>
        <Text style={styles.headerSubtext}>Discover Knowledge & Wisdom</Text>
      </View>

      {/* Welcome Section */}
      <View style={styles.welcomeCard}>
        <MaterialCommunityIcons size={28} color={GOLD} name="lightbulb-on" />
        <Text style={styles.welcomeTitle}>Start Your Journey</Text>
        <Text style={styles.welcomeText}>
          Explore resources to deepen your understanding of Islam and enrich your knowledge
        </Text>
      </View>

      {/* Cards Grid */}
      <View style={styles.cardsContainer}>
        {exploreData.map((item) => renderCard(item))}
      </View>

      {/* Footer Tip */}
      <View style={styles.footerContainer}>
        <MaterialCommunityIcons size={20} color={GOLD} name="information" />
        <Text style={[styles.footerText, { color: LIGHT_GREEN }]}>
          Tap any card to learn more about the topic
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: LIGHT_GREEN,
    marginTop: 12,
  },
  headerSubtext: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  welcomeCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 20,
    marginBottom: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  welcomeTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: LIGHT_GREEN,
    marginTop: 10,
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#666',
    textAlign: 'center',
  },
  cardsContainer: {
    marginBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  cardIconContainer: {
    width: 70,
    height: 70,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  cardContent: {
    flex: 1,
  },
  titleContainer: {
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 2,
  },
  cardTitleArabic: {
    fontSize: 14,
    fontWeight: '600',
  },
  cardDescription: {
    fontSize: 12,
    lineHeight: 16,
    color: '#888',
    fontWeight: '400',
  },
  cardArrow: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  footerContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  footerText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 12,
    flex: 1,
  },
  // Detail Page Styles
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    marginBottom: 20,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  detailCard: {
    borderRadius: 20,
    padding: 30,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  detailHeader: {
    marginBottom: 16,
  },
  detailTitle: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
    textAlign: 'center',
  },
  detailTitleAr: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  overviewCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  overviewText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#555',
  },
  contentCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  contentText: {
    fontSize: 14,
    lineHeight: 24,
    color: '#333',
    marginBottom: 12,
    fontWeight: '500',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
});
