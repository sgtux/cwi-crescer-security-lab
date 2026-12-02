import { useEffect, useState, useCallback } from 'react'
import { useDispatch } from 'react-redux'

import { UserBox, ListContainer, UserGrid, UserImage, UserInfo } from './styles'
import { usuarioService } from '../../services'
import { userChanged } from '../../store/actions'
import { SearchBtn, SearchInput, SearchBar, PageTitle } from '../../components'

export function UserList() {

    const [users, setUsers] = useState([])
    const [filtro, setFiltro] = useState('')

    const dispatch = useDispatch()

    const atualizar = useCallback(async () => {
        try {
            const res = await usuarioService.buscar(filtro)
            setUsers(res)
        } catch (err) {
            console.error(err)
            if ((err.response || {}).status === 401)
                dispatch(userChanged(null))
        }
    }, [dispatch, filtro])

    useEffect(() => atualizar(), [atualizar])

    return (
        <ListContainer>
            <PageTitle>Usuários</PageTitle>
            <SearchBar>
                <SearchInput onChange={e => setFiltro(e.target.value)} placeholder='Buscar por nome...' />
                <SearchBtn onClick={() => atualizar()}><em className="fas fa-search"></em> Pesquisar</SearchBtn>
            </SearchBar>
            <UserGrid>
                {!!users.length && users.map(p =>
                    <UserBox key={p.id}>
                        <UserImage src={p.foto} alt="" />
                        <UserInfo>
                            <b>{p.nome} {p.sobrenome}</b>
                            <div>Posts: {p.quantidadePosts}</div>
                            <div>Registrado: {p.criadoEmFormatado}</div>
                        </UserInfo>
                    </UserBox>
                )}
            </UserGrid>
        </ListContainer>
    )
}
