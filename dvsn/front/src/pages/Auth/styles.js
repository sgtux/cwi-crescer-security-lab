import styled from 'styled-components'

export const Page = styled.div`
    min-height: 100vh;
    display: flex;
    flex-direction: column;
`

export const TopBar = styled.div`
    display: flex;
    justify-content: flex-end;
    padding: 16px;
`

export const Container = styled.div`
    flex: 1;
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
    padding: 24px 16px 64px;
    display: flex;
    align-items: center;
    gap: 48px;
    @media (max-width: 860px) {
        flex-direction: column;
        gap: 32px;
        text-align: center;
    }
`

export const Hero = styled.div`
    flex: 1;
`

export const Title = styled.h1`
    font-weight: 800;
    font-size: 52px;
    line-height: 1.1;
    color: var(--primary);
    margin-bottom: 16px;
    & span {
        color: var(--accent);
    }
    @media (max-width: 860px) {
        font-size: 38px;
    }
`

export const Subtitle = styled.p`
    font-size: 22px;
    color: var(--text-muted);
    margin: 0;
    @media (max-width: 860px) {
        font-size: 18px;
    }
`

export const FormContainer = styled.div`
    width: 100%;
    max-width: 400px;
    background-color: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-md);
    padding: 24px;
    text-align: center;
`

export const TextInput = styled.input`
    display: block;
    width: 100%;
    height: 50px;
    padding: 0 14px;
    margin-bottom: 14px;
    font-size: 16px;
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

export const Button = styled.button`
    background-color: var(--primary);
    width: 100%;
    border: none;
    border-radius: var(--radius-sm);
    color: var(--primary-contrast);
    height: 50px;
    font-size: 18px;
    font-weight: 700;
    transition: 150ms;
    &:hover {
        background-color: var(--primary-hover);
        cursor: pointer;
    }
`

export const ChangeScreenButton = styled(Button)`
    width: auto;
    padding: 0 28px;
    background-color: var(--success);
    color: #fff;
    &:hover {
        background-color: var(--success);
        opacity: .9;
    }
`

export const Line = styled.div`
    border-top: 1px solid var(--border);
    margin-top: 20px;
    margin-bottom: 20px;
`

export const ErrorMessage = styled.div`
    margin-top: 14px;
    padding: 10px 14px;
    border-radius: var(--radius-sm);
    color: var(--danger);
    background-color: var(--danger-soft);
    &:empty {
        display: none;
    }
`
