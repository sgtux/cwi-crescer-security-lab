import styled from 'styled-components'

export const OverlayContainer = styled.div`
    position: fixed;
    z-index: 100;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    background-color: var(--overlay);
    backdrop-filter: blur(3px);
`

export const PostContainer = styled.div`
    width: 100%;
    max-width: 480px;
    background-color: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
    padding: 20px;
`

export const Line = styled.div`
    border-top: 1px solid var(--border);
    margin: 16px 0;
`

export const Title = styled.div`
    text-align: center;
    font-size: 20px;
    font-weight: 700;
`

export const CreatePostButton = styled.button`
    flex: 1;
    background-color: var(--primary);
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

export const CancelPostButton = styled(CreatePostButton)`
    background-color: var(--surface-2);
    border: 1px solid var(--border);
    color: var(--text);
    &:hover {
        background-color: var(--surface-3);
    }
`

export const ActionsContainer = styled.div`
    display: flex;
    gap: 12px;
`

export const PostText = styled.textarea`
    display: block;
    width: 100%;
    height: 120px;
    resize: vertical;
    font-size: 16px;
    padding: 12px;
    background-color: var(--surface-2);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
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
`
