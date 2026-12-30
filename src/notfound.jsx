import { createRoot } from 'react-dom/client'
import './page.css'
import Wordmark from './components/Wordmark'

createRoot(document.getElementById('name')).render(<Wordmark text="JOE" order={[0, 1, 2]} />)
