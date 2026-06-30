import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Person } from '../types';

interface PersonCardProps {
  person: Person;
  onPress: () => void;
}

export const PersonCard: React.FC<PersonCardProps> = ({ person, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
      <View style={styles.avatarCircle}>
        <View style={styles.avatarHead} />
        <View style={styles.avatarBody} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{person.name}</Text>
        <Text style={styles.sub}>
          {person.species.length > 0 ? 'Known Species' : 'Human'}
          {'  •  '}
          {person.gender.charAt(0).toUpperCase() + person.gender.slice(1)}
        </Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A2233',
    marginHorizontal: 16,
    marginVertical: 5,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#FFFFFF10',
  },
  avatarCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#3B4658',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginRight: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#FFFFFF22',
  },
  avatarHead: {
    position: 'absolute',
    top: 8,
    width: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: '#AAB2C0',
  },
  avatarBody: {
    width: 34,
    height: 18,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    backgroundColor: '#AAB2C0',
  },
  info: {
    flex: 1,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 3,
  },
  sub: {
    color: '#A8B0BE',
    fontSize: 12,
  },
  chevron: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '200',
    marginLeft: 8,
  },
});
