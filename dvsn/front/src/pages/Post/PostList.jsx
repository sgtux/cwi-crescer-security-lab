import { useEffect, useState, useCallback } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import DOMPurify from 'dompurify'

import { userChanged } from '../../store/actions'

import { postService } from '../../services'
import { SearchBtn, SearchInput, SearchBar } from '../../components'

import {
    PostListContainer,
    PostCard,
    PostCardHeader,
    PostUserBox,
    PostProfileImage,
    CommentProfileImage,
    PostFooter,
    PostCardBody,
    PostImage,
    CommentsTitle,
    CommentBox,
    CommentBubble,
    CommentHeader,
    NewCommentBox,
    BtnSendComment,
    NewPostButtonBox,
    BtnRemoveComment,
    BtnRemove,
    PostText,
    NewPostButton,
    FilterResult,
    EmptyState
} from './styles'

import { NewPostModal } from './NewPostModal/NewPostModal'

export function PostList() {

    const [posts, setPosts] = useState([])
    const [showNewPost, setShowNewPost] = useState(false)
    const [filtro, setFiltro] = useState('')
    const [filtroResult, setFiltroResult] = useState('')
    const [comentarios, setComentarios] = useState({})

    const { user, securityConfig } = useSelector(state => state.appState)

    const dispatch = useDispatch()

    const atualizar = useCallback(async (qsParam) => {
        setShowNewPost(false)
        try {
            const res = await postService.obterTodos(qsParam)
            setPosts(Array.isArray(res) ? res : [])
            console.log({ qsParam, filtro, sinitized: DOMPurify.sanitize(filtro || qsParam) })
            setFiltroResult(securityConfig.xssPreventionEnabled ? DOMPurify.sanitize(qsParam) : qsParam)
        } catch (err) {
            console.log(err)
            if ((err.response || {}).status === 401) {
                dispatch(userChanged(null))
            }
        }
    }, [filtro, dispatch, securityConfig])

    useEffect(() => {
        const qsParam = new URLSearchParams(document.location.search).get('filtro')
        setFiltro(qsParam || '')
        atualizar(qsParam || '')
    }, [atualizar])


    function enviarComentario(postId) {
        postService.adicionarComentario({ usuarioId: user.id, postId, texto: comentarios[postId] })
            .then(res => {
                const keyPair = { ...comentarios }
                keyPair[postId] = ''
                setComentarios(keyPair)
                atualizar()
            }).catch(err => console.log(err))

    }

    function deletarComentario(id) {
        postService.deletarComentario(id)
            .then(res => atualizar())
            .catch(err => console.log(err))
    }

    function deletarPost(id) {
        postService.deletarPost(id)
            .then(res => atualizar())
            .catch(err => console.log(err))
    }

    function buscar() {
        window.location.href = `${window.location.href.split('?')[0]}?filtro=${filtro}`
    }

    return (
        <PostListContainer>
            <SearchBar>
                <SearchInput value={filtro} onChange={e => setFiltro(e.target.value)} placeholder='Buscar posts...' />
                <SearchBtn onClick={() => buscar()}><em className="fas fa-search"></em> Buscar</SearchBtn>
            </SearchBar>
            {!!filtroResult && <FilterResult>Resultado para: <span dangerouslySetInnerHTML={{ __html: filtroResult }} /></FilterResult>}
            {!posts.length && <EmptyState>Nenhum post encontrado.</EmptyState>}
            {!!posts.length && posts.map(p =>
                <PostCard key={p.id}>
                    <PostCardHeader>
                        <PostUserBox>
                            <PostProfileImage alt="" src={p.usuario.foto} />
                            <div>
                                <h4>{p.usuario.nomeCompleto}</h4>
                                <span>{p.criadoEmFormatado}</span>
                            </div>
                        </PostUserBox>
                        {
                            p.owner &&
                            <BtnRemove title="Remover post" onClick={() => deletarPost(p.id)}>
                                <em className="fa fa-trash"></em>
                            </BtnRemove>
                        }
                    </PostCardHeader>
                    <PostCardBody>
                        <PostText>{p.texto}</PostText>
                        {p.foto && <PostImage src={p.foto} alt="" />}
                    </PostCardBody>
                    <PostFooter>
                        <CommentsTitle>Comentários ({p.comentarios.length})</CommentsTitle>
                        {!!p.comentarios.length && p.comentarios.map(x =>
                            <CommentBox key={x.id}>
                                <CommentProfileImage alt="" src={x.usuario.foto} />
                                <CommentBubble>
                                    <CommentHeader>
                                        <b>{x.usuario.nomeCompleto}</b>
                                        <small>{x.criadoEmFormatado}</small>
                                        {x.owner &&
                                            <BtnRemoveComment title="Remover comentário" onClick={() => deletarComentario(x.id)}>
                                                <em className="fa fa-trash"></em>
                                            </BtnRemoveComment>
                                        }
                                    </CommentHeader>
                                    <div dangerouslySetInnerHTML={{ __html: securityConfig.xssPreventionEnabled ? DOMPurify.sanitize(x.texto) : x.texto }} />
                                </CommentBubble>
                            </CommentBox>)
                        }
                        <NewCommentBox>
                            <input placeholder="Escreva um comentário..."
                                value={comentarios[p.id] || ''}
                                onChange={e => setComentarios({ ...comentarios, ...{ [p.id]: e.target.value, } })}
                            />
                            <BtnSendComment onClick={() => enviarComentario(p.id)}><em className="fas fa-paper-plane"></em> Enviar</BtnSendComment>
                        </NewCommentBox>
                    </PostFooter>
                </PostCard>)
            }
            {showNewPost && <NewPostModal onSuccess={() => atualizar()} onClose={() => setShowNewPost(false)} />}
            <NewPostButtonBox>
                <NewPostButton onClick={() => setShowNewPost(true)}><em className="fas fa-plus"></em> Novo Post</NewPostButton>
            </NewPostButtonBox>
        </PostListContainer>
    )
}
