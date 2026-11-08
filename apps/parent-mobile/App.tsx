import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { colors } from './src/theme/colors';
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

type AppTab = 'HOME' | 'ATTENDANCE' | 'RESULTS' | 'NOTICES' | 'PROFILE';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [activeTab, setActiveTab] = useState<AppTab>('HOME');
  const [childrenList, setChildrenList] = useState<LinkedChild[]>(mockLinkedChildren);
  const [activeChildId, setActiveChildId] = useState<string>('child-01');
  const [notices, setNotices] = useState<ParentNotice[]>(mockParentNotices);
  const [showChildSwitcher, setShowChildSwitcher] = useState(false);

  const activeChild =
    childrenList.find((c) => c.id === activeChildId) || childrenList[0];

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ExpoStatusBar style="dark" />
        <LoginScreen onLoginSuccess={() => setIsAuthenticated(true)} />
      </SafeAreaView>
    );
  }

  const handleLinkStudentSuccess = (newChild: LinkedChild) => {
    setChildrenList([...childrenList, newChild]);
    setActiveChildId(newChild.id);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ExpoStatusBar style="dark" />

      {/* Main Screen Container */}
      <View style={styles.screenContainer}>
        {activeTab === 'HOME' && (
          <HomeScreen
            child={activeChild}
            notices={notices}
            onOpenChildSwitcher={() => setShowChildSwitcher(true)}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}
        {activeTab === 'ATTENDANCE' && (
          <AttendanceScreen
            child={activeChild}
            onOpenChildSwitcher={() => setShowChildSwitcher(true)}
          />
        )}
        {activeTab === 'RESULTS' && (
          <ResultsScreen
            child={activeChild}
            onOpenChildSwitcher={() => setShowChildSwitcher(true)}
          />
        )}
        {activeTab === 'NOTICES' && (
          <NoticesScreen
            notices={notices}
            onOpenChildSwitcher={() => setShowChildSwitcher(true)}
          />
        )}
        {activeTab === 'PROFILE' && (
          <ProfileScreen
            childrenList={childrenList}
            onLogout={() => setIsAuthenticated(false)}
            onLinkStudentSuccess={handleLinkStudentSuccess}
          />
        )}
      </View>

      {/* Child Switcher Bottom Sheet Modal */}
      <ChildSwitcherModal
        visible={showChildSwitcher}
        childrenList={childrenList}
        selectedChildId={activeChildId}
        onSelectChild={(id) => setActiveChildId(id)}
        onClose={() => setShowChildSwitcher(false)}
        onLinkNewChild={() => setActiveTab('PROFILE')}
      />

      {/* Material 3 Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        {[
          { key: 'HOME', label: 'Home', icon: '🏠' },
          { key: 'ATTENDANCE', label: 'Attendance', icon: '📅' },
          { key: 'RESULTS', label: 'Results', icon: '📊' },
          { key: 'NOTICES', label: 'Notices', icon: '📢' },
          { key: 'PROFILE', label: 'Profile', icon: '👤' },
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.tabBtn}
              onPress={() => setActiveTab(tab.key as AppTab)}
              activeOpacity={0.7}
            >
              <View style={[styles.tabIconBg, isActive && styles.tabIconBgActive]}>
                <Text style={styles.tabIcon}>{tab.icon}</Text>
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
  safeArea: {
    flex: 1,
    backgroundColor: '#fffbfe',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  screenContainer: {
    flex: 1,
  },
  bottomNav: {
    flexDirection: 'row',
    height: 64,
    backgroundColor: '#f7f2fa',
    borderTopWidth: 1,
    borderTopColor: '#cac4d0',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: Platform.OS === 'ios' ? 8 : 4,
  },
  tabBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  tabIconBg: {
    width: 44,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  tabIconBgActive: {
    backgroundColor: '#eaddff',
  },
  tabIcon: {
    fontSize: 16,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
  tabLabelActive: {
    color: '#21005d',
    fontWeight: 'bold',
  },
  tabLabelInactive: {
    color: '#79747e',
  },
});
