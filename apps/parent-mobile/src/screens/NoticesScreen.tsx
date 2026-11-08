import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { colors } from '../theme/colors';
import { ParentNotice } from '../mock/parent-mock-data';

interface NoticesScreenProps {
  notices: ParentNotice[];
  onOpenChildSwitcher: () => void;
}

export const NoticesScreen: React.FC<NoticesScreenProps> = ({
  notices,
  onOpenChildSwitcher,
}) => {
  const [selectedNotice, setSelectedNotice] = useState<ParentNotice | null>(null);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>School Notices & Circulars</Text>
        <Text style={styles.subtitle}>
          Official administrative broadcasts and urgent advisories from school authorities.
        </Text>
      </View>

      <View style={styles.list}>
        {notices.map((n) => {
          const isEmergency = n.priority === 'EMERGENCY';
          const isUrgent = n.priority === 'URGENT';

          return (
            <TouchableOpacity
              key={n.id}
              style={[
                styles.card,
                isEmergency && styles.cardEmergency,
                isUrgent && styles.cardUrgent,
              ]}
              onPress={() => setSelectedNotice(selectedNotice?.id === n.id ? null : n)}
              activeOpacity={0.8}
            >
              <View style={styles.cardTop}>
                <View
                  style={[
                    styles.priorityBadge,
                    isEmergency && styles.badgeEmergency,
                    isUrgent && styles.badgeUrgent,
                  ]}
                >
                  <Text
                    style={[
                      styles.priorityText,
                      isEmergency && styles.textEmergency,
                      isUrgent && styles.textUrgent,
                    ]}
                  >
                    {n.priority}
                  </Text>
                </View>
                <Text style={styles.dateText}>{n.date}</Text>
              </View>

              <Text style={styles.noticeTitle}>{n.title}</Text>
              <Text
                style={styles.noticeContent}
                numberOfLines={selectedNotice?.id === n.id ? undefined : 2}
              >
                {n.content}
              </Text>

              <View style={styles.cardFooter}>
                <Text style={styles.schoolTag}>🏛 {n.schoolName}</Text>
                <Text style={styles.expandText}>
                  {selectedNotice?.id === n.id ? 'Tap to collapse ▲' : 'Tap to expand ▼'}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffbfe',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
    gap: 16,
  },
  header: {
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1d1b20',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: '#49454f',
  },
  list: {
    gap: 12,
  },
  card: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  cardEmergency: {
    backgroundColor: '#f9dedc',
    borderColor: '#f2b8b5',
  },
  cardUrgent: {
    backgroundColor: '#fff4d6',
    borderColor: '#ffe082',
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priorityBadge: {
    backgroundColor: '#f3edf7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  badgeEmergency: {
    backgroundColor: '#b3261e',
  },
  badgeUrgent: {
    backgroundColor: '#8a5300',
  },
  priorityText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#49454f',
  },
  textEmergency: {
    color: '#ffffff',
  },
  textUrgent: {
    color: '#ffffff',
  },
  dateText: {
    fontSize: 10,
    color: '#79747e',
  },
  noticeTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1d1b20',
  },
  noticeContent: {
    fontSize: 12,
    color: '#49454f',
    lineHeight: 18,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#cac4d0',
    paddingTop: 8,
    marginTop: 4,
  },
  schoolTag: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6750a4',
  },
  expandText: {
    fontSize: 10,
    color: '#79747e',
  },
});

