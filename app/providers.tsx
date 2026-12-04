"use client";

import { createContext, useContext } from "react";
import { ThemeProvider } from "next-themes";
import type { ProfileSocialLink } from "@/lib/social-data";

type SocialProfile = {
  links: ProfileSocialLink[];
  email: string;
  fullName?: string;
  location?: string;
};

const SocialProfileContext = createContext<SocialProfile>({
  links: [],
  email: "",
});

export function useSocialProfile() {
  return useContext(SocialProfileContext);
}

export function Providers({
  children,
  socialProfile,
}: {
  children: React.ReactNode;
  socialProfile: SocialProfile;
}) {
  return (
    <SocialProfileContext.Provider value={socialProfile}>
      <ThemeProvider enableSystem={true} attribute="class">
        {children}
      </ThemeProvider>
    </SocialProfileContext.Provider>
  );
}
