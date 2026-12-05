import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { colors } from './src/theme/colors';
import { m3Shape, m3FontFamily } from './src/theme/tokens';
import {
  mockLinkedChildren,
  mockParentNotices,
  LinkedChild,
  ParentNotice,
} from './src/mock/parent-mock-data';
import { LoginScreen } from './src/screens/LoginScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { AttendanceScreen } from './src/screens/AttendanceScreen';
import { ResultsScreen } from './src/screens/ResultsScreen';
import { NoticesScreen } from './src/screens/NoticesScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { ChildSwitcherModal } from './src/components/ChildSwitcherModal';

export type DockTab = 'HOME' | 'ATTENDANCE' | 'RESULTS' | 'NOTICES';

type MaterialIconName = React.ComponentProps<typeof MaterialIcons>['name'];

/**
 * Strictly 4 destinations in the bottom dock (M3 Navigation Bar):
 * Home | Attendance | Results | Notices
 * Profile & Account settings open via the Google Account avatar in the Top App Bar.
 */
const DOCK_TABS: Array<{
  key: DockTab;
  label: string;
  icon: MaterialIconName;
}> = [
  { key: 'HOME', label: 'Home', icon: 'home' },
  { key: 'ATTENDANCE', label: 'Attendance', icon: 'event-available' },
  { key: 'RESULTS', label: 'Results', icon: 'insights' },
  { key: 'NOTICES', label: 'Notices', icon: 'notifications' },
];

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
  });

  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [activeTab, setActiveTab] = useState<DockTab>('HOME');
  const [showProfileScreen, setShowProfileScreen] = useState(false);
  const [openLinkChildOnProfile, setOpenLinkChildOnProfile] = useState(false);
  const [childrenList, setChildrenList] = useState<LinkedChild[]>(mockLinkedChildren);
  const [activeChildId, setActiveChildId] = useState<string>('child-01');
  const [notices, setNotices] = useState<ParentNotice[]>(mockParentNotices);
  const [showChildSwitcher, setShowChildSwitcher] = useState(false);

  const activeChild =
    childrenList.find((c) => c.id === activeChildId) || childrenList[0];

  const unreadCount = notices.filter((n) => !n.isRead).length;

  const handleMarkNoticeRead = (noticeId: string) => {
    setNotices((prev) =>
      prev.map((n) => (n.id === noticeId ? { ...n, isRead: true } : n))
    );
  };

  const handleMarkAllNoticesRead = () => {
    setNotices((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleLinkStudentSuccess = (newChild: LinkedChild) => {
    setChildrenList([...childrenList, newChild]);
    setActiveChildId(newChild.id);
  };

  if (!fontsLoaded && !fontError) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ExpoStatusBar style="dark" />
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ExpoStatusBar style="dark" />
        <LoginScreen onLoginSuccess={() => setIsAuthenticated(true)} />
      </SafeAreaView>
    );
  }

  if (showProfileScreen) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ExpoStatusBar style="dark" />
        <ProfileScreen
          childrenList={childrenList}
          activeChildId={activeChildId}
          onSelectChild={(id) => setActiveChildId(id)}
          onBack={() => {
            setShowProfileScreen(false);
            setOpenLinkChildOnProfile(false);
          }}
          onLogout={() => {
            setShowProfileScreen(false);
            setOpenLinkChildOnProfile(false);
            setIsAuthenticated(false);
          }}
          onLinkStudentSuccess={handleLinkStudentSuccess}
          initialOpenLinkModal={openLinkChildOnProfile}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ExpoStatusBar style="dark" />

      {/* Main Content Area */}
      <View style={styles.screenContainer}>
        {activeTab === 'HOME' && (
          <HomeScreen
            child={activeChild}
            notices={notices}
            onOpenChildSwitcher={() => setShowChildSwitcher(true)}
            onOpenProfile={() => setShowProfileScreen(true)}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}
        {activeTab === 'ATTENDANCE' && (
          <AttendanceScreen
            child={activeChild}
            onOpenProfile={() => setShowProfileScreen(true)}
          />
        )}
        {activeTab === 'RESULTS' && (
          <ResultsScreen
            child={activeChild}
            onOpenProfile={() => setShowProfileScreen(true)}
          />
        )}
        {activeTab === 'NOTICES' && (
          <NoticesScreen
            notices={notices}
            onMarkRead={handleMarkNoticeRead}
            onMarkAllRead={handleMarkAllNoticesRead}
            onOpenProfile={() => setShowProfileScreen(true)}
          />
        )}
      </View>

      {/* Child Switcher Material 3 Bottom Sheet */}
      <ChildSwitcherModal
        visible={showChildSwitcher}
        childrenList={childrenList}
        selectedChildId={activeChildId}
        onSelectChild={(id) => setActiveChildId(id)}
        onClose={() => setShowChildSwitcher(false)}
        onLinkNewChild={() => {
          setOpenLinkChildOnProfile(true);
          setShowProfileScreen(true);
        }}
      />

      {/* 4-Button Google Material 3 Bottom Dock */}
      <View style={styles.bottomDock}>
        {DOCK_TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          const showBadge = tab.key === 'NOTICES' && unreadCount > 0;

          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.tabBtn}
              onPress={() => setActiveTab(tab.key)}
              activeOpacity={0.75}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={tab.label}
            >
              <View style={[styles.tabIndicator, isActive && styles.tabIndicatorActive]}>
                <MaterialIcons
                  name={tab.icon}
                  size={22}
                  color={isActive ? colors.onPrimaryContainer : colors.onSurfaceVariant}
                />
                {showBadge ? (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </Text>
                  </View>
                ) : null}
              </View>
              <Text
                style={[
                  styles.tabLabel,
                  isActive ? styles.tabLabelActive : styles.tabLabelInactive,
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  screenContainer: {
    flex: 1,
  },
  bottomDock: {
    flexDirection: 'row',
    height: Platform.OS === 'ios' ? 80 : 74,
    backgroundColor: colors.navBarSurface,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 16 : 10,
    paddingHorizontal: 12,
  },
  tabBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    gap: 4,
  },
  tabIndicator: {
    width: 64,
    height: 32,
    borderRadius: m3Shape.full,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  tabIndicatorActive: {
    backgroundColor: colors.primaryContainer,
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 12,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: colors.navBarSurface,
  },
  badgeText: {
    fontFamily: m3FontFamily.bold,
    color: '#ffffff',
    fontSize: 9,
  },
  tabLabel: {
    fontFamily: m3FontFamily.medium,
    fontSize: 12,
    letterSpacing: 0.1,
  },
  tabLabelActive: {
    fontFamily: m3FontFamily.bold,
    color: colors.onSurface,
  },
  tabLabelInactive: {
    fontFamily: m3FontFamily.medium,
    color: colors.onSurfaceVariant,
  },
});
