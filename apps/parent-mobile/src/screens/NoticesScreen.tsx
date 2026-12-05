import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { m3Shape, m3Typography, m3FontFamily } from '../theme/tokens';
import { MaterialTopBar } from '../components/MaterialTopBar';
import { ParentNotice } from '../mock/parent-mock-data';

interface NoticesScreenProps {
  notices: ParentNotice[];
  onMarkRead: (noticeId: string) => void;
  onMarkAllRead: () => void;
  onOpenProfile: () => void;
}

export const NoticesScreen: React.FC<NoticesScreenProps> = ({
  notices,
  onMarkRead,
  onMarkAllRead,
  onOpenProfile,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(notices[0]?.id ?? null);
  const [filter, setFilter] = useState<'ALL' | 'UNREAD' | 'EMERGENCY'>('ALL');

  const unreadCount = notices.filter((n) => !n.isRead).length;

  const filteredNotices = notices.filter((n) => {
    if (filter === 'UNREAD') return !n.isRead;
    if (filter === 'EMERGENCY') return n.priority === 'EMERGENCY' || n.priority === 'URGENT';
    return true;
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <MaterialTopBar
        title="Notices"
        onOpenProfile={onOpenProfile}
      />

      {/* Google Files-inspired Filter Chips + Mark Read */}
      <View style={styles.filterHeaderRow}>
        <View style={styles.filterRow}>
          {(
            [
              { key: 'ALL', label: `All (${notices.length})` },
              { key: 'UNREAD', label: `Unread (${unreadCount})` },
              { key: 'EMERGENCY', label: 'Urgent' },
            ] as const
          ).map((f) => {
            const isSelected = filter === f.key;
            return (
              <TouchableOpacity
                key={f.key}
                style={[styles.filterChip, isSelected && styles.filterChipActive]}
                onPress={() => setFilter(f.key)}
                activeOpacity={0.75}
              >
                {isSelected ? (
                  <MaterialIcons name="check" size={14} color={colors.onPrimaryContainer} />
                ) : null}
                <Text style={[styles.filterChipText, isSelected && styles.filterChipTextActive]}>
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {unreadCount > 0 ? (
          <TouchableOpacity
            style={styles.markReadBtn}
            onPress={onMarkAllRead}
            activeOpacity={0.75}
          >
            <MaterialIcons name="done-all" size={15} color={colors.primary} />
            <Text style={styles.markReadText}>Read all</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Circulars List */}
      <View style={styles.list}>
        {filteredNotices.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIconCircle}>
              <MaterialIcons name="notifications-off" size={26} color={colors.onSurfaceVariant} />
            </View>
            <Text style={styles.emptyTitle}>All caught up</Text>
            <Text style={styles.emptySubtitle}>
              No notices match this filter right now.
            </Text>
          </View>
        ) : (
          filteredNotices.map((n) => {
            const isEmergency = n.priority === 'EMERGENCY';
            const isUrgent = n.priority === 'URGENT';
            const isExpanded = expandedId === n.id;

            return (
              <TouchableOpacity
                key={n.id}
                style={[
                  styles.card,
                  isEmergency && styles.cardEmergency,
                  isUrgent && styles.cardUrgent,
                ]}
                onPress={() => {
                  setExpandedId(isExpanded ? null : n.id);
                  if (!n.isRead) onMarkRead(n.id);
                }}
                activeOpacity={0.85}
              >
                <View style={styles.cardTop}>
                  <View style={styles.topLeft}>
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
                          (isEmergency || isUrgent) && styles.priorityTextLight,
                        ]}
                      >
                        {n.priority}
                      </Text>
                    </View>
                    {!n.isRead ? <View style={styles.unreadDot} /> : null}
                  </View>
                  <Text style={styles.dateText}>{n.date}</Text>
                </View>

                <Text style={styles.noticeTitle}>{n.title}</Text>
                <Text
                  style={styles.noticeContent}
                  numberOfLines={isExpanded ? undefined : 2}
                >
                  {n.content}
                </Text>

                <View style={styles.cardFooter}>
                  <View style={styles.schoolTagRow}>
                    <MaterialIcons name="account-balance" size={14} color={colors.primary} />
                    <Text style={styles.schoolTag}>{n.schoolName}</Text>
                  </View>
                  <View style={styles.expandRow}>
                    <Text style={styles.expandText}>
                      {isExpanded ? 'Collapse' : 'Read more'}
                    </Text>
                    <MaterialIcons
                      name={isExpanded ? 'expand-less' : 'expand-more'}
                      size={18}
                      color={colors.onSurfaceVariant}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 28,
    gap: 14,
  },
  filterHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    flexWrap: 'wrap',
  },
  markReadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: m3Shape.full,
  },
  markReadText: {
    ...m3Typography.labelLarge,
    fontSize: 12,
    color: colors.primary,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: m3Shape.small,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.outline,
  },
  filterChipActive: {
    backgroundColor: colors.primaryContainer,
    borderColor: colors.primaryContainer,
  },
  filterChipText: {
    ...m3Typography.labelLarge,
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  filterChipTextActive: {
    color: colors.onPrimaryContainer,
  },
  list: {
    gap: 12,
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: m3Shape.extraLarge,
    padding: 32,
    alignItems: 'center',
    gap: 6,
  },
  emptyIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    ...m3Typography.titleMedium,
    color: colors.onSurface,
  },
  emptySubtitle: {
    ...m3Typography.bodySmall,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: m3Shape.extraLarge,
    padding: 18,
    gap: 8,
  },
  cardEmergency: {
    backgroundColor: colors.dangerSurface,
  },
  cardUrgent: {
    backgroundColor: colors.warningSurface,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  priorityBadge: {
    backgroundColor: colors.surfaceContainerLow,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: m3Shape.full,
  },
  badgeEmergency: {
    backgroundColor: colors.danger,
  },
  badgeUrgent: {
    backgroundColor: colors.warning,
  },
  priorityText: {
    ...m3Typography.labelSmall,
    fontSize: 10,
    color: colors.onSurfaceVariant,
  },
  priorityTextLight: {
    color: '#ffffff',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  dateText: {
    ...m3Typography.bodySmall,
    fontSize: 11,
    color: colors.onSurfaceVariant,
  },
  noticeTitle: {
    ...m3Typography.titleSmall,
    fontSize: 15,
    color: colors.onSurface,
  },
  noticeContent: {
    ...m3Typography.bodyMedium,
    color: colors.onSurfaceVariant,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
    paddingTop: 10,
    marginTop: 4,
  },
  schoolTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  schoolTag: {
    ...m3Typography.labelLarge,
    fontSize: 12,
    color: colors.primary,
  },
  expandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  expandText: {
    ...m3Typography.bodySmall,
    fontFamily: m3FontFamily.semiBold,
    color: colors.onSurfaceVariant,
  },
});
