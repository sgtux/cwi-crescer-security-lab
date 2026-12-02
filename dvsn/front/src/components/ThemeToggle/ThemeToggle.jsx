import { useState } from 'react'
import styled from 'styled-components'

import { getTheme, setTheme, Themes } from '../../utils/theme'

const ToggleButton = styled.button`
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid var(--border);
    background-color: var(--surface-2);
    color: var(--text);
    font-size: 16px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: 150ms;
    flex-shrink: 0;
    &:hover {
        background-color: var(--surface-3);
    }
`

export function ThemeToggle({ className }) {

    const [theme, setThemeState] = useState(getTheme())

    function toggle() {
        const next = theme === Themes.DARK ? Themes.LIGHT : Themes.DARK
        setTheme(next)
        setThemeState(next)
    }

    const label = theme === Themes.DARK ? 'Usar tema claro' : 'Usar tema escuro'

    return (
        <ToggleButton className={className} onClick={toggle} title={label} aria-label={label}>
            <em className={theme === Themes.DARK ? 'fas fa-sun' : 'fas fa-moon'}></em>
        </ToggleButton>
    )
}
