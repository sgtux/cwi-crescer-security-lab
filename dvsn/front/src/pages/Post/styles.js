import styled from 'styled-components'

export const PostListContainer = styled.div`
    max-width: 640px;
    margin: 0 auto;
`

export const FilterResult = styled.div`
    margin-bottom: 16px;
    padding: 10px 16px;
    border-radius: var(--radius);
    background-color: var(--primary-soft);
    color: var(--text);
    font-size: 14px;
`

export const EmptyState = styled.div`
    text-align: center;
    color: var(--text-muted);
    padding: 48px 16px;
`

export const PostCard = styled.article`
    margin-bottom: 20px;
    background-color: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
`

export const PostUserBox = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    & h4 {
        font-size: 15px;
        font-weight: 700;
    }
    & span {
        font-size: 12px;
        color: var(--text-muted);
    }
`

export const PostProfileImage = styled.img`
    height: 44px;
    width: 44px;
    border-radius: 50%;
    object-fit: cover;
    flex-shrink: 0;
    background-color: var(--surface-2);
`

export const CommentProfileImage = styled(PostProfileImage)`
    height: 34px;
    width: 34px;
`

export const PostCardHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 16px 0;
`

export const PostCardBody = styled.div`
    padding: 12px 16px 16px;
`

export const PostImage = styled.img`
    display: block;
    width: 100%;
    max-height: 520px;
    object-fit: cover;
    border-radius: var(--radius);
    background-color: var(--surface-2);
`

export const PostFooter = styled.div`
    padding: 12px 16px 16px;
    border-top: 1px solid var(--border);
`

export const CommentsTitle = styled.div`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-muted);
    margin-bottom: 4px;
`

export const CommentBox = styled.div`
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin-top: 10px;
`

export const CommentBubble = styled.div`
    background-color: var(--surface-2);
    padding: 8px 12px;
    border-radius: 16px;
    min-width: 0;
    overflow-wrap: anywhere;
`

export const CommentHeader = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    & b {
        font-size: 14px;
    }
    & small {
        font-size: 11px;
        color: var(--text-muted);
    }
`

export const NewCommentBox = styled.div`
    margin-top: 14px;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 4px 4px 4px 16px;
    background-color: var(--surface-2);
    border: 1px solid var(--border);
    border-radius: 999px;
    transition: 150ms;
    &:focus-within {
        border-color: var(--primary);
        box-shadow: 0 0 0 3px var(--primary-soft);
    }
    & input {
        flex: 1;
        min-width: 0;
        height: 36px;
        background-color: transparent;
        border: none;
        outline: none;
    }
`

export const BtnSendComment = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 36px;
    padding: 0 14px;
    border: none;
    border-radius: 999px;
    background-color: var(--primary);
    color: var(--primary-contrast);
    font-weight: 600;
    font-size: 13px;
    transition: 150ms;
    &:hover {
        background-color: var(--primary-hover);
        cursor: pointer;
    }
`

export const NewPostButtonBox = styled.div`
    position: fixed;
    right: 24px;
    bottom: 24px;
    z-index: 40;
`

export const BtnRemove = styled.button`
    color: var(--text-muted);
    border: none;
    background-color: transparent;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    font-size: 15px;
    transition: 150ms;
    &:hover {
        cursor: pointer;
        color: var(--danger);
        background-color: var(--danger-soft);
    }
`

export const BtnRemoveComment = styled(BtnRemove)`
    width: 24px;
    height: 24px;
    font-size: 11px;
`

export const Line = styled.div`
    margin: 10px 0;
    border-top: 1px solid var(--border);
`

export const PostText = styled.div`
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    margin-bottom: 12px;
`

export const NewPostButton = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background-color: var(--primary);
    border: none;
    border-radius: 999px;
    color: var(--primary-contrast);
    height: 52px;
    padding: 0 22px;
    font-size: 16px;
    font-weight: 700;
    box-shadow: var(--shadow-lg);
    transition: 150ms;
    &:hover {
        background-color: var(--primary-hover);
        transform: translateY(-1px);
        cursor: pointer;
    }
`
