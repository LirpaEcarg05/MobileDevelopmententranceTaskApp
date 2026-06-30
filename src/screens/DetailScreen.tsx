import React from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { ScreenShell } from '../components/ScreenShell';

type DetailScreenNavProp = NativeStackNavigationProp<RootStackParamList, 'Detail'>;
type DetailScreenRouteProp = RouteProp<RootStackParamList, 'Detail'>;

interface Props {
  navigation: DetailScreenNavProp;
  route: DetailScreenRouteProp;
}

interface InfoRowProps {
  label: string;
  value: string;
}

const InfoRow: React.FC<InfoRowProps> = ({ label, value }) => (
  <View style={styles.row}>
    <Text style={styles.rowLabel}>{label}</Text>
    <Text style={styles.rowValue}>{value}</Text>
  </View>
);

const capitalize = (str: string) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : 'Unknown';

const formatMass = (mass: string) => {
  if (mass === 'unknown' || mass === 'n/a') return 'Unknown';
  return `${mass} kg`;
};

const formatHeight = (height: string) => {
  if (height === 'unknown' || height === 'n/a') return 'Unknown';
  return `${height} cm`;
};

const characterRole = (name: string) => {
  if (name === 'Luke Skywalker') return 'Jedi Knight';
  if (name === 'Darth Vader') return 'Sith Lord';
  if (name === 'Leia Organa') return 'Princess';
  if (name === 'Yoda') return 'Jedi Master';
  if (name === 'Obi-Wan Kenobi') return 'Jedi Master';
  return 'Galactic Citizen';
};

export const DetailScreen: React.FC<Props> = ({ navigation, route }) => {
  const { person } = route.params;

  return (
    <ScreenShell>
      <StatusBar barStyle="light-content" backgroundColor="#0B0F19" />
      <SafeAreaView style={styles.container}>
        <View style={styles.topBar}>
          <Pressable style={styles.iconButton} onPress={navigation.goBack} hitSlop={10}>
            <Text style={styles.backIcon}>‹</Text>
          </Pressable>
          <Pressable style={styles.iconButton} hitSlop={10}>
            <Text style={styles.starIcon}>☆</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.hero}>
            <View style={styles.avatarRing}>
              <View style={styles.avatar}>
                <View style={styles.avatarHead} />
                <View style={styles.avatarBody} />
              </View>
            </View>
            <Text style={styles.name}>{person.name}</Text>
            <Text style={styles.role}>{characterRole(person.name)}</Text>
          </View>

          <View style={styles.infoCard}>
            <InfoRow label="Gender" value={capitalize(person.gender)} />
            <InfoRow label="Height" value={formatHeight(person.height)} />
            <InfoRow label="Mass" value={formatMass(person.mass)} />
            <InfoRow label="Hair Color" value={capitalize(person.hair_color)} />
            <InfoRow label="Eye Color" value={capitalize(person.eye_color)} />
            <InfoRow label="Birth Year" value={person.birth_year} />
            <InfoRow label="Skin Color" value={capitalize(person.skin_color)} />
            <InfoRow label="Homeworld" value={person.homeworld ? 'Tatooine' : 'Unknown'} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    height: 56,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: '200',
    marginTop: -3,
  },
  starIcon: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '300',
  },
  scroll: {
    paddingHorizontal: 16,
    paddingBottom: 34,
  },
  hero: {
    alignItems: 'center',
    paddingTop: 18,
    paddingBottom: 28,
  },
  avatarRing: {
    width: 146,
    height: 146,
    borderRadius: 73,
    borderWidth: 3,
    borderColor: '#FFD54F',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#293142',
    alignItems: 'center',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  avatarHead: {
    position: 'absolute',
    top: 25,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#B6BCC8',
  },
  avatarBody: {
    width: 92,
    height: 58,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    backgroundColor: '#B6BCC8',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '800',
    textAlign: 'center',
  },
  role: {
    color: '#FFD54F',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 6,
  },
  infoCard: {
    backgroundColor: '#1A2233',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FFFFFF10',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  row: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#FFFFFF0F',
  },
  rowLabel: {
    color: '#C7CEDA',
    fontSize: 15,
  },
  rowValue: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'right',
    flexShrink: 1,
    marginLeft: 18,
  },
});
