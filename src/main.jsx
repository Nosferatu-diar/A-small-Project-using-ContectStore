import { createRoot } from 'react-dom/client'
import App from './App'
import { GlobalContextProvider } from './context/GlobalContext'
import './index.css'

createRoot(document.getElementById('root')).render(
	<GlobalContextProvider>
		<App />
	</GlobalContextProvider>
)
