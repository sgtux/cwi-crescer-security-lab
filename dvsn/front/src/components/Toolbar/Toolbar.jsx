import React, { useEffect, useCallback } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { userChanged, menuChanged, securityConfigChanged } from '../../store/actions'
import { usuarioService, adminService } from '../../services'
import { MenuStates } from '../../utils'

import { ThemeToggle } from '../ThemeToggle/ThemeToggle'

import {
    BtnLogout,
    PostProfileImage,
    Container,
    Inner,
    Brand,
    MenuProfile,
    MenuPanel,
    MenuHeader,
    ContainerMenu,
    Line,
    ActionBox,
    RightBox,
    BtnMenu,
    MenuItem
} from './styles'

export function Toolbar() {

    const { user, menu } = useSelector(state => state.appState)

    const dispatch = useDispatch()

    const init = useCallback(async () => {
        try {
            const config = await adminService.getSecurityConfig()
            dispatch(securityConfigChanged(config))
        } catch (err) {
            if (err.toJSON().status === 401) {
                dispatch(userChanged(null))
            }
        }
    }, [dispatch])

    useEffect(() => init(), [init])

    function logout() {
        usuarioService.logout()
            .then(() => {
                dispatch(menuChanged(MenuStates.POSTS))
                dispatch(userChanged(null))
            })
    }

    function menuAlterado(novoMenu) {
        if (document.activeElement)
            document.activeElement.blur()
        if (novoMenu !== menu)
            dispatch(menuChanged(novoMenu))
    }

    const isAdmin = (user || {}).funcao === 1

    return (
        <Container>
            <Inner>
                <Brand>
                    <img src="favicon.ico" alt='' />
                    <div>DV<span>S</span>N</div>
                </Brand>
                <ActionBox>
                    <BtnMenu onClick={() => menuAlterado(MenuStates.POSTS)} selected={menu === MenuStates.POSTS}>
                        <em className="fas fa-newspaper"></em><span>Posts</span>
                    </BtnMenu>
                    <BtnMenu onClick={() => menuAlterado(MenuStates.USUARIOS)} selected={menu === MenuStates.USUARIOS}>
                        <em className="fas fa-users"></em><span>Usuários</span>
                    </BtnMenu>
                    {isAdmin &&
                        <BtnMenu onClick={() => menuAlterado(MenuStates.HASH)} selected={menu === MenuStates.HASH}>
                            <em className="fas fa-hashtag"></em><span>Hash</span>
                        </BtnMenu>
                    }
                    {isAdmin &&
                        <BtnMenu onClick={() => menuAlterado(MenuStates.SECURITY_CONFIG)} selected={menu === MenuStates.SECURITY_CONFIG}>
                            <em className="fas fa-shield-alt"></em><span>Segurança</span>
                        </BtnMenu>
                    }
                </ActionBox>
                <RightBox>
                    <ThemeToggle />
                    <ContainerMenu tabIndex={0}>
                        <PostProfileImage alt="" src={user.foto} />
                        <MenuProfile>
                            <MenuPanel>
                                <MenuHeader title={user.nomeCompleto}>{user.nomeCompleto}</MenuHeader>
                                <Line />
                                <MenuItem onClick={() => menuAlterado(MenuStates.EDIT_PROFILE)}>
                                    <em className="fas fa-user-edit"></em>Editar perfil
                                </MenuItem>
                                <MenuItem onClick={() => menuAlterado(MenuStates.CHANGE_PASSWORD)}>
                                    <em className="fas fa-key"></em>Alterar senha
                                </MenuItem>
                                <Line />
                                <BtnLogout onClick={() => logout()}>
                                    <em className="fas fa-sign-out-alt"></em>Sair
                                </BtnLogout>
                            </MenuPanel>
                        </MenuProfile>
                    </ContainerMenu>
                </RightBox>
            </Inner>
        </Container>
    )
}