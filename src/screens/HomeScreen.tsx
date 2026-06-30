import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { usePeopleStore } from '../store/usePeopleStore';
import { Person, RootStackParamList } from '../types';
import { PersonCard } from '../components/PersonCard';
import { ScreenShell } from '../components/ScreenShell';

type HomeScreenNavProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavProp;
}

const normalize = (value: string) => value.trim().toLowerCase();

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { people, loading, error, isOffline, fetchPeople } = usePeopleStore();
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchPeople();
  }, [fetchPeople]);

  const filteredPeople = useMemo(() => {
    const search = normalize(query);
    if (!search) return people;

    return people.filter((person) =>
      `${person.name} ${person.gender} ${person.birth_year}`.toLowerCase().includes(search),
    );
  }, [people, query]);

  const handlePersonPress = (person: Person) => {
    navigation.navigate('Detail', { person });
  };

  return (
    <ScreenShell>
      <StatusBar barStyle="light-content" backgroundColor="#0B0F19" />
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <View style={styles.header}>
          <Image
            source={require('../../assets/icons/logo_starwars.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.headerTitle}>Star Wars Characters</Text>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search characters..."
            placeholderTextColor="#9CA3AF"
            style={styles.searchInput}
            autoCorrect={false}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')} hitSlop={8}>
              <Text style={styles.clearSearch}>×</Text>
            </Pressable>
          )}
        </View>

        {isOffline && (
          <View style={styles.offlineBanner}>
            <Image
              source={require('../../assets/icons/no-wifi.png')}
              style={styles.offlineIcon}
              resizeMode="contain"
            />
            <View style={styles.offlineCopy}>
              <Text style={styles.offlineTitle}>Offline Mode</Text>
            </View>
          </View>
        )}

        {error ? (
          <View style={styles.statePanel}>
            <Text style={styles.errorIcon}>!</Text>
            <Text style={styles.stateText}>Something went wrong.</Text>
            <Text style={styles.stateSubText}>{error}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={fetchPeople} activeOpacity={0.8}>
              <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : loading ? (
          <View style={styles.statePanel}>
            <ActivityIndicator size="large" color="#FFD54F" />
            <Text style={styles.stateText}>Loading...</Text>
          </View>
        ) : (
          <FlatList
            data={filteredPeople}
            keyExtractor={(item) => item.url}
            renderItem={({ item }) => (
              <PersonCard person={item} onPress={() => handlePersonPress(item)} />
            )}
            contentContainerStyle={[
              styles.listContent,
              filteredPeople.length === 0 && styles.emptyListContent,
            ]}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>⌬</Text>
                <Text style={styles.emptyTitle}>No Characters Found</Text>
                <Text style={styles.emptyText}>Try a different search.</Text>
              </View>
            }
            showsVerticalScrollIndicator={false}
          />
        )}
      </SafeAreaView>
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 14,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 10,
  },
  logo: {
    width: 34,
    height: 34,
  },
  searchBox: {
    height: 50,
    marginHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#1A2233',
    borderWidth: 1,
    borderColor: '#FFFFFF12',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  searchIcon: {
    color: '#C7CEDA',
    fontSize: 24,
    marginRight: 9,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    paddingVertical: 0,
  },
  clearSearch: {
    color: '#FFFFFF',
    fontSize: 24,
    lineHeight: 24,
  },
  offlineBanner: {
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E58A2C',
    backgroundColor: '#7A3509',
    flexDirection: 'row',
    alignItems: 'center',
  },
  offlineIcon: {
    width: 28,
    height: 28,
    marginRight: 10,
  },
  offlineCopy: {
    flex: 1,
  },
  offlineTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  offlineText: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 2,
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  statePanel: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  errorIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: '#EF4444',
    color: '#EF4444',
    fontSize: 34,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 56,
    marginBottom: 24,
  },
  stateText: {
    color: '#FFFFFF',
    fontSize: 15,
    marginTop: 18,
    textAlign: 'center',
  },
  stateSubText: {
    color: '#A8B0BE',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  retryButton: {
    minWidth: 120,
    backgroundColor: '#FFD54F',
    paddingHorizontal: 28,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  retryText: {
    color: '#111827',
    fontWeight: '800',
    fontSize: 15,
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyIcon: {
    color: '#A8B0BE',
    fontSize: 54,
    marginBottom: 10,
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  emptyText: {
    color: '#A8B0BE',
    fontSize: 13,
    marginTop: 5,
  },
});
