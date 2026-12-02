import styled from 'styled-components'

export const FooterContainer = styled.footer`
    text-align: center;
    padding: 24px;
    font-size: 12px;
    color: var(--text-muted);
`

export const Card = styled.div`
    background-color: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-sm);
    padding: 24px;
`

export const PageTitle = styled.h2`
    font-size: 22px;
    font-weight: 700;
    margin-bottom: 20px;
`

export const SearchBar = styled.div`
    display: flex;
    gap: 8px;
    margin-bottom: 20px;
`

export const SearchInput = styled.input`
    flex: 1;
    min-width: 0;
    background-color: var(--surface);
    border: 1px solid var(--border);
    border-radius: 999px;
    height: 44px;
    padding: 0 20px;
    font-size: 15px;
    transition: 150ms;
    &:focus {
        outline: 0;
        border-color: var(--primary);
        box-shadow: 0 0 0 3px var(--primary-soft);
    }
`

export const SearchBtn = styled.button`
    height: 44px;
    border-radius: 999px;
    border: none;
    padding: 0 20px;
    font-size: 14px;
    font-weight: 600;
    background-color: var(--primary);
    color: var(--primary-contrast);
    transition: 150ms;
    &:hover {
        cursor: pointer;
        background-color: var(--primary-hover);
    }
`

export const TextInput = styled.input`
    display: block;
    width: 100%;
    height: 42px;
    padding: 0 12px;
    font-size: 15px;
    background-color: var(--surface-2);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    transition: 150ms;
    &:focus {
        outline: 0;
        border-color: var(--primary);
        box-shadow: 0 0 0 3px var(--primary-soft);
    }
`

export const ErrorMessage = styled.div`
    color: var(--danger);
    background-color: var(--danger-soft);
    border-radius: var(--radius-sm);
    padding: 10px 14px;
    text-align: center;
    margin-top: 12px;
    &:empty {
        display: none;
    }
`

export const SuccessMessage = styled.div`
    color: var(--success);
    background-color: var(--success-soft);
    border-radius: var(--radius-sm);
    padding: 10px 14px;
    text-align: center;
    margin-top: 12px;
`

export const CustomButton = styled.button`
    background-color: var(--primary);
    width: 100%;
    border: none;
    border-radius: var(--radius-sm);
    color: var(--primary-contrast);
    height: 44px;
    font-size: 15px;
    font-weight: 600;
    transition: 150ms;
    &:hover {
        background-color: var(--primary-hover);
        cursor: pointer;
    }
    &:disabled {
        opacity: .5;
        cursor: not-allowed;
    }
`

export const SaveButton = styled(CustomButton)`
    width: auto;
    min-width: 140px;
    padding: 0 24px;
`

export const ResetButton = styled(SaveButton)`
    background-color: var(--surface-2);
    border: 1px solid var(--border);
    color: var(--text);
    &:hover {
        background-color: var(--surface-3);
    }
`
