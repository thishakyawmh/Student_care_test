import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { m3Shape, m3Elevation, m3Typography, m3FontFamily } from '../theme/tokens';
import { LinkedChild } from '../mock/parent-mock-data';

interface ChildSwitcherModalProps {
  visible: boolean;
  childrenList: LinkedChild[];
  selectedChildId: string;
  onSelectChild: (childId: string) => void;
  onClose: () => void;
  onLinkNewChild?: () => void;
}

export const ChildSwitcherModal: React.FC<ChildSwitcherModalProps> = ({
  visible,
  childrenList,
  selectedChildId,
  onSelectChild,
  onClose,
  onLinkNewChild,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          <View style={styles.handle} />

          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={styles.title}>Switch Student</Text>
              <Text style={styles.subtitle}>
                Select an enrolled child to update your view
              </Text>
            </View>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeBtn}
              accessibilityRole="button"
              accessibilityLabel="Close student switcher"
            >
              <MaterialIcons name="close" size={20} color={colors.onSurfaceVariant} />
            </TouchableOpacity>
          </View>

          <View style={styles.list}>
            {childrenList.map((child) => {
              const isSelected = child.id === selectedChildId;
              const initials = child.name
                .split(' ')
                .slice(0, 2)
                .map((p) => p[0])
                .join('')
                .toUpperCase();

              return (
                <TouchableOpacity
                  key={child.id}
                  style={[styles.childCard, isSelected && styles.childCardActive]}
                  onPress={() => {
                    onSelectChild(child.id);
                    onClose();
                  }}
                  activeOpacity={0.75}
                >
                  <View style={[styles.avatar, isSelected && styles.avatarActive]}>
                    <Text style={[styles.avatarText, isSelected && styles.avatarTextActive]}>
                      {initials}
                    </Text>
                  </View>

                  <View style={styles.info}>
                    <Text style={styles.childName}>{child.name}</Text>
                    <Text style={styles.schoolText}>{child.schoolName}</Text>
                    <Text style={styles.metaText}>
                      {child.section} • Roll #{child.rollNo} • {child.admissionNo}
                    </Text>
                  </View>

                  <MaterialIcons
                    name={isSelected ? 'check-circle' : 'radio-button-unchecked'}
                    size={22}
                    color={isSelected ? colors.primary : colors.borderStrong}
                  />
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            style={styles.linkNewBtn}
            onPress={() => {
              onClose();
              if (onLinkNewChild) onLinkNewChild();
            }}
            activeOpacity={0.8}
          >
            <MaterialIcons name="person-add-alt-1" size={18} color={colors.onPrimaryContainer} />
            <Text style={styles.linkNewBtnText}>Link Another Student</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(31, 31, 31, 0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: m3Shape.extraLarge,
    borderTopRightRadius: m3Shape.extraLarge,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
    ...m3Elevation.level2,
  },
  handle: {
    width: 32,
    height: 4,
    backgroundColor: colors.borderStrong,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
    opacity: 0.45,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  title: {
    ...m3Typography.titleLarge,
    color: colors.onSurface,
  },
  subtitle: {
    ...m3Typography.bodyMedium,
    color: colors.onSurfaceVariant,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    gap: 10,
  },
  childCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: m3Shape.large,
    backgroundColor: colors.surfaceContainerLow,
    gap: 12,
  },
  childCardActive: {
    backgroundColor: colors.secondaryContainer,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarActive: {
    backgroundColor: colors.primary,
  },
  avatarText: {
    fontFamily: m3FontFamily.bold,
    color: colors.onSurfaceVariant,
    fontSize: 14,
  },
  avatarTextActive: {
    color: colors.onPrimary,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  childName: {
    ...m3Typography.titleSmall,
    fontSize: 15,
    color: colors.onSurface,
  },
  schoolText: {
    ...m3Typography.bodySmall,
    fontFamily: m3FontFamily.medium,
    color: colors.primary,
  },
  metaText: {
    ...m3Typography.bodySmall,
    fontSize: 11,
    color: colors.onSurfaceVariant,
  },
  linkNewBtn: {
    marginTop: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: m3Shape.full,
    backgroundColor: colors.primaryContainer,
  },
  linkNewBtnText: {
    ...m3Typography.labelLarge,
    fontSize: 14,
    color: colors.onPrimaryContainer,
  },
});
