import { useState } from 'react'
import { Screen, Tabs, Title } from '../ui/ui'
import { NoisePage } from './noise-page'
import { EqPage } from './eq-page'
import { SystemPage } from './system-page'
import type { ZikClient } from '@/protocol/client'
import { TrackBar } from './track-bar'

type Tab = 'noise' | 'eq' | 'system'

type ZikPanelProps = {
    client: ZikClient
}

export function ZikPanel({ client }: ZikPanelProps) {
    const [tab, setTab] = useState<Tab>('noise')

    return (
        <>
            <Title>Parrot Zik 3</Title>
            <TrackBar client={client} />
            
            <Tabs<Tab>
                value={tab}
                onChange={setTab}
                items={[
                    { value: 'noise', label: 'Шум' },
                    { value: 'eq', label: 'Звук' },
                    { value: 'system', label: 'Система' },
                ]}
            />

            <Screen key={tab}>
                {tab === 'noise' && <NoisePage client={client} />}
                {tab === 'eq' && <EqPage client={client} />}
                {tab === 'system' && <SystemPage client={client} />}
            </Screen>
        </>
    )
}