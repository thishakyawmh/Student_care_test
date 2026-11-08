import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import { colors } from '../theme/colors';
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
            <Text style={styles.title}>Select Student Profile</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>✕</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.subtitle}>
            Switch dashboard context between your enrolled children:
          </Text>

          <View style={styles.list}>
            {childrenList.map((child) => {
              const isSelected = child.id === selectedChildId;
              return (
                <TouchableOpacity
                  key={child.id}
                  style={[styles.childCard, isSelected && styles.childCardActive]}
                  onPress={() => {
                    onSelectChild(child.id);
                    onClose();
                  }}
                  activeOpacity={0.7}
                >
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                      {child.name.substring(0, 2).toUpperCase()}
                    </Text>
                  </View>

                  <View style={styles.info}>
                    <View style={styles.nameRow}>
                      <Text style={styles.childName}>{child.name}</Text>
                      {isSelected && (
                        <View style={styles.activeBadge}>
                          <Text style={styles.activeBadgeText}>Active</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.schoolText}>{child.schoolName}</Text>
                    <Text style={styles.metaText}>
                      {child.section} • Roll #{child.rollNo} • Adm: {child.admissionNo}
                    </Text>
                  </View>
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
          >
            <Text style={styles.linkNewBtnText}>+ Link Another Student Profile</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 36,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: '#cac4d0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1d1b20',
  },
  closeBtn: {
    padding: 4,
  },
  closeBtnText: {
    fontSize: 16,
    color: '#79747e',
  },
  subtitle: {
    fontSize: 12,
    color: '#49454f',
    marginBottom: 16,
  },
  list: {
    gap: 12,
  },
  childCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#cac4d0',
    backgroundColor: '#f7f2fa',
  },
  childCardActive: {
    borderColor: '#6750a4',
    backgroundColor: '#eaddff',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#6750a4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  info: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  childName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1d1b20',
  },
  activeBadge: {
    backgroundColor: '#6750a4',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  activeBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  schoolText: {
    fontSize: 12,
    color: '#6750a4',
    fontWeight: '600',
    marginBottom: 2,
  },
  metaText: {
    fontSize: 11,
    color: '#49454f',
  },
  linkNewBtn: {
    marginTop: 20,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#6750a4',
    backgroundColor: '#fffbfe',
  },
  linkNewBtnText: {
    color: '#6750a4',
    fontWeight: 'bold',
    fontSize: 13,
  },
});

