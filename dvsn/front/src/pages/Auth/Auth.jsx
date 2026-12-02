import React, { useEffect, useState, useCallback } from 'react'
import { useDispatch } from 'react-redux'

import { Page, TopBar, Container, Hero, Title, Subtitle } from './styles'
import { ThemeToggle, Footer } from '../../components'

import { userChanged } from '../../store/actions'

import { usuarioService } from '../../services'

import { Login } from './Login'
import { Create } from './Create'


export function Auth() {

    const [isLogin, setIsLogin] = useState(true)
    const dispatch = useDispatch()

    const init = useCallback(async () => {
        try {
            const data = await usuarioService.getUserLogado()
            dispatch(userChanged(data))
        } catch (e) {
            console.log(e)
        }
    }, [dispatch])

    useEffect(() => init(), [init])

    return (
        <Page>
            <TopBar>
                <ThemeToggle />
            </TopBar>
            <Container>
                <Hero>
                    <Title>Damn <span>Vulnerable</span> Social Network</Title>
                    <Subtitle>Uma aplicação vulnerável indicada para testes e entendimento de conceitos de segurança em Aplicações WEB</Subtitle>
                </Hero>
                {isLogin ? <Login onChangeMode={() => setIsLogin(false)} /> : <Create onChangeMode={() => setIsLogin(true)} />}
            </Container>
            <Footer />
        </Page>
    )
}