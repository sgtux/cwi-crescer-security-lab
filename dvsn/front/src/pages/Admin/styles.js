import styled from 'styled-components'

export const Container = styled.div`
    max-width: 860px;
    margin: 0 auto;
`

export const Panel = styled.div`
    background-color: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-sm);
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 16px;
`

export const FieldName = styled.span`
    font-size: 14px;
    font-weight: 600;
`

export const FieldLabel = styled.label`
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-muted);
    margin-bottom: 6px;
`

export const GroupField = styled.fieldset`
    background-color: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-sm);
    padding: 8px 20px 20px;
    margin: 0 0 20px;
    min-width: 0;
    & > legend {
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: .6px;
        color: var(--primary);
        background-color: var(--surface);
        border: 1px solid var(--border);
        border-radius: 999px;
        padding: 4px 12px;
    }
    & iframe {
        display: block;
        width: 100%;
        height: 420px;
        margin-top: 16px;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background-color: var(--bg);
    }
`

export const FieldBox = styled.label`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px 16px;
    padding: 12px 0;
    border-bottom: 1px solid var(--border);
    &:last-of-type {
        border-bottom: none;
    }
    & > input:not([type='checkbox']) {
        flex: 1 1 260px;
        max-width: 480px;
    }
`

export const Actions = styled.div`
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-bottom: 20px;
`

export const RadioGroup = styled.div`
    display: flex;
    gap: 20px;
    & label {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
    }
`

export const ResultBox = styled.div`
    padding: 12px 16px;
    border-radius: var(--radius-sm);
    background-color: var(--success-soft);
    color: var(--success);
    font-family: source-code-pro, Menlo, Monaco, Consolas, monospace;
    overflow-wrap: anywhere;
`
