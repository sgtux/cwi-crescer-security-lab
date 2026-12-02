const THEME_KEY = '@THEME'

export const Themes = {
    LIGHT: 'light',
    DARK: 'dark'
}

function prefersDark() {
    return typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function getTheme() {
    try {
        const saved = localStorage.getItem(THEME_KEY)
        if (saved === Themes.LIGHT || saved === Themes.DARK)
            return saved
    } catch (e) { }
    return prefersDark() ? Themes.DARK : Themes.LIGHT
}

export function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme)
}

export function setTheme(theme) {
    try {
        localStorage.setItem(THEME_KEY, theme)
    } catch (e) { }
    applyTheme(theme)
}
