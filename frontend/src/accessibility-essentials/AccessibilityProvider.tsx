import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { normalizeHex } from './contrast'
import {
  translations,
  type Language,
  type Translation,
} from './translations'

const STORAGE_KEYS = {
  nightMode: 'accessibility-essentials:night-mode',
  colours: 'accessibility-essentials:colours',
  language: 'accessibility-essentials:language',
} as const

const LIGHT_BACKGROUND = '#d8c9a3'
const LIGHT_TEXT = '#211a12'
const DARK_BACKGROUND = '#121212'
const DARK_TEXT = '#f5f5f5'

type ColourSettings = {
  background: string | null
  text: string | null
}

type AccessibilityContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  nightMode: boolean
  setNightMode: (enabled: boolean) => void
  effectiveBackground: string
  effectiveText: string
  setBackgroundColor: (colour: string) => void
  setTextColor: (colour: string) => void
  resetColors: () => void
  t: Translation
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(
  null,
)

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Storage may be unavailable (for example, in private browsing).
  }
}

function loadNightMode(): boolean {
  return readStorage(STORAGE_KEYS.nightMode) === 'true'
}

function loadLanguage(): Language {
  return readStorage(STORAGE_KEYS.language) === 'fr' ? 'fr' : 'en'
}

function loadColours(): ColourSettings {
  const raw = readStorage(STORAGE_KEYS.colours)
  if (!raw) return { background: null, text: null }

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') {
      return { background: null, text: null }
    }

    const values = parsed as Record<string, unknown>
    const background =
      typeof values.background === 'string'
        ? normalizeHex(values.background)
        : null
    const text =
      typeof values.text === 'string' ? normalizeHex(values.text) : null

    return { background, text }
  } catch {
    return { background: null, text: null }
  }
}

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(loadLanguage)
  const [nightMode, setNightMode] = useState<boolean>(loadNightMode)
  const [colours, setColours] = useState<ColourSettings>(loadColours)

  const t = translations[language]

  const effectiveBackground =
    colours.background ?? (nightMode ? DARK_BACKGROUND : LIGHT_BACKGROUND)
  const effectiveText = colours.text ?? (nightMode ? DARK_TEXT : LIGHT_TEXT)

  const setBackgroundColor = useCallback((colour: string) => {
    const normalised = normalizeHex(colour)
    if (!normalised) return
    setColours((current) => ({ ...current, background: normalised }))
  }, [])

  const setTextColor = useCallback((colour: string) => {
    const normalised = normalizeHex(colour)
    if (!normalised) return
    setColours((current) => ({ ...current, text: normalised }))
  }, [])

  const resetColors = useCallback(() => {
    setColours({ background: null, text: null })
  }, [])

  useEffect(() => {
    writeStorage(STORAGE_KEYS.nightMode, String(nightMode))
  }, [nightMode])

  useEffect(() => {
    writeStorage(STORAGE_KEYS.language, language)
  }, [language])

  useEffect(() => {
    writeStorage(STORAGE_KEYS.colours, JSON.stringify(colours))
  }, [colours])

  useEffect(() => {
    const root = document.documentElement
    root.lang = language
    root.style.colorScheme = nightMode ? 'dark' : 'light'
    root.style.setProperty('--accessibility-bg', effectiveBackground)
    root.style.setProperty('--accessibility-fg', effectiveText)
    document.title = t.documentTitle
  }, [language, nightMode, effectiveBackground, effectiveText, t])

  const value = useMemo<AccessibilityContextValue>(
    () => ({
      language,
      setLanguage,
      nightMode,
      setNightMode,
      effectiveBackground,
      effectiveText,
      setBackgroundColor,
      setTextColor,
      resetColors,
      t,
    }),
    [
      language,
      nightMode,
      effectiveBackground,
      effectiveText,
      setBackgroundColor,
      setTextColor,
      resetColors,
      t,
    ],
  )

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  )
}

export function useAccessibility(): AccessibilityContextValue {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error(
      'useAccessibility must be used inside AccessibilityProvider',
    )
  }
  return context
}
