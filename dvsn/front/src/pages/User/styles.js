import styled from 'styled-components'

export const Container = styled.div`
    max-width: 440px;
    margin: 24px auto 0;
    background-color: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-sm);
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 14px;
`

export const ListContainer = styled.div`
    max-width: 960px;
    margin: 0 auto;
`

export const UserGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
`

export const UserBox = styled.div`
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px;
    background-color: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-sm);
    transition: 150ms;
    &:hover {
        box-shadow: var(--shadow-md);
        transform: translateY(-1px);
    }
`

export const UserImage = styled.img`
    width: 72px;
    height: 72px;
    border-radius: var(--radius);
    object-fit: cover;
    flex-shrink: 0;
    background-color: var(--surface-2);
`

export const UserInfo = styled.div`
    min-width: 0;
    & b {
        display: block;
        font-size: 16px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    & div {
        font-size: 13px;
        color: var(--text-muted);
        margin-top: 2px;
    }
`

export const FieldName = styled.label`
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-muted);
    margin-bottom: 6px;
`
