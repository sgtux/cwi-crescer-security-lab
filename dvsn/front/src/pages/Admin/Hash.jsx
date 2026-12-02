import { useEffect, useState } from 'react'

import { adminService } from '../../services'

import { TextInput, ErrorMessage, CustomButton, PageTitle } from '../../components'
import { Container, Panel, FieldLabel, RadioGroup, ResultBox } from './styles'

export function Hash() {

    const [hash, setHash] = useState('')
    const [tipo, setTipo] = useState(0)
    const [errorMessage, setErrorMessage] = useState('')
    const [resultado, setResultado] = useState('')

    useEffect(() => {
        setErrorMessage('')
        setResultado('')
    }, [hash, tipo])

    function quebrar() {

        adminService.hashRainbowTable(hash, tipo)
            .then(res => {
                if (res)
                    setResultado(res.texto)
                else
                    setErrorMessage('Não foi possível quebrar o Hash informado.')
            })
            .catch(err => console.log(err))

    }

    return (
        <Container style={{ maxWidth: 560 }}>
            <PageTitle>Quebrar Hash (Rainbow Table)</PageTitle>
            <Panel>
                <div>
                    <FieldLabel>Hash</FieldLabel>
                    <TextInput placeholder="ex.: 5f4dcc3b5aa765d61d8327deb882cf99" onChange={e => setHash(e.target.value)} />
                </div>
                <RadioGroup>
                    <label>
                        <input type="radio" name="tipo" value="1" onChange={e => setTipo(Number(e.target.value))} />
                        MD5
                    </label>
                    <label>
                        <input type="radio" name="tipo" value="2" onChange={e => setTipo(Number(e.target.value))} />
                        SHA1
                    </label>
                </RadioGroup>
                <CustomButton onClick={() => quebrar()}>Tentar Quebrar</CustomButton>
                {resultado && <ResultBox>Resultado: {resultado}</ResultBox>}
                {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
            </Panel>
        </Container>
    )
}
