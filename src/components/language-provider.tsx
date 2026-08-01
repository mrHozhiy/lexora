"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { LanguageCode } from "@/types";

interface LanguageContextValue { activeLanguage: LanguageCode; enabledLanguages: LanguageCode[]; setActiveLanguage: (code: LanguageCode) => void; toggleLanguage: (code: LanguageCode) => void; }
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [activeLanguage, setActiveLanguageState] = useState<LanguageCode>("es");
  const [enabledLanguages, setEnabledLanguages] = useState<LanguageCode[]>(["es", "en"]);
  const value = useMemo(() => ({ activeLanguage, enabledLanguages, setActiveLanguage: (code: LanguageCode) => { if (enabledLanguages.includes(code)) setActiveLanguageState(code); }, toggleLanguage: (code: LanguageCode) => { setEnabledLanguages(current => { if (current.includes(code)) { if (code === activeLanguage || current.length === 1) return current; return current.filter(item => item !== code); } return [...current, code]; }); } }), [activeLanguage, enabledLanguages]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() { const context = useContext(LanguageContext); if (!context) throw new Error("useLanguage должен использоваться внутри LanguageProvider"); return context; }
