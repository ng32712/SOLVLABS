import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { auth, googleProvider, testConnection } from '../lib/firebase';
import {
  checkIsAdminUser,
  fetchContactSettings,
  fetchPublishedProjects,
  fetchPublishedTeam,
  type ManagedProject,
  type ManagedTeamMember,
  type PublicContactSettings,
} from '../lib/siteRepository';

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  adminCheckLoading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  publishedProjects: ManagedProject[];
  publishedTeam: ManagedTeamMember[];
  contactSettings: PublicContactSettings | null;
  publicDataLoading: boolean;
  refreshPublicData: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminCheckLoading, setAdminCheckLoading] = useState(false);

  const [publishedProjects, setPublishedProjects] = useState<ManagedProject[]>([]);
  const [publishedTeam, setPublishedTeam] = useState<ManagedTeamMember[]>([]);
  const [contactSettings, setContactSettings] =
    useState<PublicContactSettings | null>(null);
  const [publicDataLoading, setPublicDataLoading] = useState(true);

  useEffect(() => {
    void testConnection();
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        setAdminCheckLoading(true);
        const adminResult = await checkIsAdminUser(
          nextUser.uid,
          nextUser.email,
          nextUser.emailVerified
        );
        setIsAdmin(adminResult);
        setAdminCheckLoading(false);
      } else {
        setIsAdmin(false);
        setAdminCheckLoading(false);
      }
    });
    return unsubscribe;
  }, []);

  const refreshPublicData = useCallback(async () => {
    setPublicDataLoading(true);
    const [projects, team, settings] = await Promise.all([
      fetchPublishedProjects(),
      fetchPublishedTeam(),
      fetchContactSettings(),
    ]);
    setPublishedProjects(projects);
    setPublishedTeam(team);
    setContactSettings(settings);
    setPublicDataLoading(false);
  }, []);

  useEffect(() => {
    void refreshPublicData();
  }, [refreshPublicData]);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  const value = useMemo<FirebaseContextValue>(
    () => ({
      user,
      authReady,
      isAdmin,
      adminCheckLoading,
      signInWithGoogle,
      signOutUser,
      publishedProjects,
      publishedTeam,
      contactSettings,
      publicDataLoading,
      refreshPublicData,
    }),
    [
      user,
      authReady,
      isAdmin,
      adminCheckLoading,
      signInWithGoogle,
      signOutUser,
      publishedProjects,
      publishedTeam,
      contactSettings,
      publicDataLoading,
      refreshPublicData,
    ]
  );

  return (
    <FirebaseContext.Provider value={value}>{children}</FirebaseContext.Provider>
  );
}

export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase must be used inside FirebaseProvider');
  }
  return ctx;
}
