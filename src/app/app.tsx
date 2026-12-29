import { useState } from 'react'
import { App as AppLayout } from '../ui/ui'
import { ConnectScreen } from '../pages/connect-screen'
import { ZikPanel } from '../pages/zik-panel'
import { ZikClient } from '@/protocol/client'

type Status = 'idle' | 'connecting' | 'ready' | 'error'

export function App() {
    const [status, setStatus] = useState<Status>('idle')
    const [client, setClient] = useState<ZikClient | null>(null)

    const onConnect = async () => {
        setStatus('connecting')
        const client = await ZikClient.connect()
        setClient(client)
        setTimeout(() => setStatus('ready'), 600)
    }

    return (
        <AppLayout>
            {status === 'ready' && client
                ?   <ZikPanel client={client} />
                :   <ConnectScreen onConnect={onConnect} />
            }
        </AppLayout>
    )
}