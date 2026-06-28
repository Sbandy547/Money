import { useState, useEffect, useCallback } from "react";

export interface Profile {
  name: string;
  email: string;
}

const STORAGE_KEY = "eshibobo_profiles";
const SESSION_KEY = "eshibobo_current";

function getProfiles(): Record<string, Profile> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveProfiles(profiles: Record<string, Profile>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
}

function getSession(): Profile | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(() => getSession());

  const signup = useCallback((name: string, email: string) => {
    const profiles = getProfiles();
    const newProfile: Profile = { name, email };
    profiles[email.toLowerCase()] = newProfile;
    saveProfiles(profiles);
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(newProfile));
    setProfile(newProfile);
  }, []);

  const login = useCallback((email: string): boolean => {
    const profiles = getProfiles();
    const found = profiles[email.toLowerCase()];
    if (!found) return false;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(found));
    setProfile(found);
    return true;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    setProfile(null);
  }, []);

  return { profile, signup, login, logout };
}
