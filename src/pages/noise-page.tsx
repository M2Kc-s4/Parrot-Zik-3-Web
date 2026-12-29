import { useState } from 'react'
import {
    Card,
    ChoiceGrid,
    ChoiceTile,
    Field,
    FieldLabel,
    SectionTitle,
    Select,
    Spinner,
    Switch,
} from '../ui/ui'
import { BatteryRing } from '../ui/battery-ring'
import { useFetch } from '../hooks/use-fetch'
import type { ZikClient } from '@/protocol/client'
import { api } from '@/protocol/api'
import { useNotify } from '../hooks/use-notify'
import { ENDPOINTS } from '@/protocol/endpoints'

type NoisePageProps = {
    client: ZikClient
}

export function NoisePage({ client }: NoisePageProps) {
    const battery = useFetch(() => api.battery.get(client))
    useNotify(client, ENDPOINTS.battery.get, battery.refetch)
    
    const noise = useFetch(() => api.noise.get(client))
    const phoneMode = useFetch(() => api.noise.phoneModeGet(client))

    
    const setNoise = (type:  "anc" | "aoc" | "off", value: 0 | 1 | 2) => {
        api.noise.set(client, type, value).then(noise.refetch)
    }


    const setPhoneMode = (string: string) => {
        const type = string.slice(0, 3) as any
        const value = Number(string.at(4)) as any
        
        api.noise.phoneModeSet(client, type, value).then(phoneMode.refetch)
    }


    const setAutoNc = (checked: boolean) => {
        api.noise.autoSet(client, checked).then(noise.refetch)
    }
    

    if (!phoneMode.data || !battery.data || !noise.data) return <Spinner />
    
    return (
        <>
            <BatteryRing value={battery.data.percent} charging={battery.data.state === 'charging'} />

            <SectionTitle>Шумодав</SectionTitle>
            <ChoiceGrid>
                <ChoiceTile 
                    active={noise.data.type === 'aoc' && noise.data.value === 2} 
                    onPick={() => setNoise('aoc', 2)}
                >
                    Улица+
                </ChoiceTile>

                <ChoiceTile 
                    active={noise.data.type === 'aoc' && noise.data.value === 1} 
                    onPick={() => setNoise('aoc', 1)}
                >
                    Улица
                </ChoiceTile>

                <ChoiceTile 
                    active={noise.data.type === 'off'}  
                    onPick={() => setNoise('off', 1)}
                >
                    Выкл
                </ChoiceTile>

                <ChoiceTile 
                    active={noise.data.type === 'anc' && noise.data.value === 1} 
                    onPick={() => setNoise('anc', 1)}
                >
                    Тише
                </ChoiceTile>

                <ChoiceTile 
                    active={noise.data.type === 'anc' && noise.data.value === 2} 
                    onPick={() => setNoise('anc', 2)}
                >
                    Тишина
                </ChoiceTile>
            </ChoiceGrid>

            <Card>
                <Field>
                    <FieldLabel hint="Подстраивается под окружение">Авто-шумодав</FieldLabel>
                    <Switch checked={noise.data.autoNc} onChange={setAutoNc} />
                </Field>
                <Field>
                    <FieldLabel>Режим телефона</FieldLabel>
                    <Select value={`${phoneMode.data.phoneMode}.${phoneMode.data.phoneModeValue}`} onChange={setPhoneMode}>
                        <option value="off.1">Выкл</option>
                        <option value="aoc.1">Тише</option>
                        <option value="anc.2">Тишина</option>
                    </Select>
                </Field>
            </Card>
        </>
    )
}