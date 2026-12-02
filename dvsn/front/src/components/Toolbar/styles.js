import styled from 'styled-components'

export const Container = styled.header`
    position: sticky;
    top: 0;
    z-index: 50;
    background-color: var(--surface);
    border-bottom: 1px solid var(--border);
    box-shadow: var(--shadow-sm);
`

export const Inner = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    height: 64px;
    padding: 0 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
`

export const Brand = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 800;
    font-size: 20px;
    letter-spacing: .5px;
    & img {
        height: 36px;
        width: 36px;
    }
    & span {
        color: var(--accent);
    }
    @media (max-width: 720px) {
        & > div {
            display: none;
        }
    }
`

export const ActionBox = styled.nav`
    display: flex;
    gap: 4px;
    overflow-x: auto;
`

export const BtnMenu = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    border: none;
    border-radius: var(--radius-sm);
    padding: 10px 14px;
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
    background-color: ${({ selected }) => selected ? 'var(--primary-soft)' : 'transparent'};
    color: ${({ selected }) => selected ? 'var(--primary)' : 'var(--text-muted)'};
    transition: 150ms;
    &:hover {
        cursor: pointer;
        background-color: ${({ selected }) => selected ? 'var(--primary-soft)' : 'var(--surface-2)'};
        color: ${({ selected }) => selected ? 'var(--primary)' : 'var(--text)'};
    }
    @media (max-width: 720px) {
        & > span {
            display: none;
        }
    }
`

export const RightBox = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
`

export const ContainerMenu = styled.div`
    position: relative;
    &:hover > div,
    &:focus-within > div {
        visibility: visible;
        opacity: 1;
        transform: translateY(0);
    }
`

export const PostProfileImage = styled.img`
    display: block;
    height: 40px;
    width: 40px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid var(--border);
    cursor: pointer;
`

export const MenuProfile = styled.div`
    position: absolute;
    right: 0;
    top: 100%;
    padding-top: 8px;
    width: 230px;
    visibility: hidden;
    opacity: 0;
    transform: translateY(-4px);
    transition: 150ms;
`

export const MenuPanel = styled.div`
    background-color: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    box-shadow: var(--shadow-lg);
    padding: 6px;
`

export const MenuHeader = styled.div`
    padding: 10px 12px;
    font-weight: 700;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`

export const Line = styled.div`
    margin: 6px 0;
    border-top: 1px solid var(--border);
`

export const MenuItem = styled.button`
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    border: none;
    background-color: transparent;
    padding: 10px 12px;
    border-radius: var(--radius-sm);
    text-align: left;
    font-size: 14px;
    color: var(--text);
    transition: 150ms;
    & em {
        width: 16px;
        color: var(--text-muted);
    }
    &:hover {
        cursor: pointer;
        background-color: var(--surface-2);
    }
`

export const BtnLogout = styled(MenuItem)`
    color: var(--danger);
    & em {
        color: var(--danger);
    }
`
