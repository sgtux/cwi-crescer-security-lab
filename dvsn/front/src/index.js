import React from 'react'
import { Provider } from 'react-redux'
import ReactDOM from 'react-dom'
import './index.css'
import { RootComponent } from './components'
import { Store } from './store'
import { applyTheme, getTheme } from './utils/theme'

applyTheme(getTheme())

ReactDOM.render(
  <React.StrictMode>
    <Provider store={Store}>
      <RootComponent />
    </Provider>
  </React.StrictMode>,
  document.getElementById('root')
)
