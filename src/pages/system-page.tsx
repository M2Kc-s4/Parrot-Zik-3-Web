import {
    Card,
    Field,
    FieldLabel,
    Info,
    InfoGrid,
    SectionTitle,
    Select,
    Spinner,
    Switch,
} from '../ui/ui'
import { useFetch } from '../hooks/use-fetch'
import type { ZikClient } from '@/protocol/client'
import { api } from '@/protocol/api'

type SystemPageProps = {
    client: ZikClient
}

export function SystemPage({ client }: SystemPageProps) {
    const headDetection = useFetch(() => api.system.headDetectionGet(client))
    const autoPowerOff = useFetch(() => api.system.autoPowerOffGet(client))
    const autoConnection = useFetch(() => api.system.autoConnectionGet(client))
    const tts = useFetch(() => api.software.ttsGet(client))
    const flightMode = useFetch(() => api.flightMode.get(client))
    const version = useFetch(() => api.software.versionGet(client))
    const pi = useFetch(() => api.system.piGet(client))
    const btAddress = useFetch(() => api.bluetooth.nameGet(client))
    const deviceType = useFetch(() => api.system.deviceTypeGet(client))

    const setHeadDetection = (v: boolean) => {
        api.system.headDetectionSet(client, v).then(headDetection.refetch)
    }
    const setAutoPowerOff = (v: string) => {
        api.system.autoPowerOffSet(client, Number(v)).then(autoPowerOff.refetch)
    }
    const setAutoConnection = (v: boolean) => {
        api.system.autoConnectionSet(client, v).then(autoConnection.refetch)
    }
    const setTts = (v: boolean) => {
        (v ? api.software.ttsEnable(client) : api.software.ttsDisable(client))
            .then(tts.refetch)
    }
    const setFlightMode = (v: boolean) => {
        (v ? api.flightMode.enable(client) : api.flightMode.disable(client))
            .then(flightMode.refetch)
    }


    if (
        headDetection.data === null ||
        autoPowerOff.data === null ||
        autoConnection.data === null ||
        tts.data === null ||
        flightMode.data === null ||
        !version.data ||
        !pi.data ||
        !btAddress.data ||
        deviceType.data === null
    ) return <Spinner />

    return (
        <>
            <Card>
                <Field>
                    <FieldLabel>Пауза при снятии</FieldLabel>
                    <Switch checked={headDetection.data} onChange={setHeadDetection} />
                </Field>
                <Field>
                    <FieldLabel>Автовыключение</FieldLabel>
                    <Select value={String(autoPowerOff.data)} onChange={setAutoPowerOff}>
                        <option value="0">Никогда</option>
                        <option value="5">5 мин</option>
                        <option value="10">10 мин</option>
                        <option value="15">15 мин</option>
                        <option value="30">30 мин</option>
                        <option value="60">60 мин</option>
                    </Select>
                </Field>
                <Field>
                    <FieldLabel>Автоподключение</FieldLabel>
                    <Switch checked={autoConnection.data} onChange={setAutoConnection} />
                </Field>
            </Card>

            <Card>
                <Field>
                    <FieldLabel>Голосовые подсказки (TTS)</FieldLabel>
                    <Switch checked={tts.data} onChange={setTts} />
                </Field>
                <Field>
                    <FieldLabel>Режим полёта</FieldLabel>
                    <Switch checked={flightMode.data} onChange={setFlightMode} />
                </Field>
            </Card>

            <SectionTitle>Устройство</SectionTitle>
            <InfoGrid>
                <Info k="Bluetooth" v={btAddress.data} />
                <Info k="Прошивка" v={version.data.sip6} />
                <Info k="PI" v={pi.data} />
                <Info k="Тип" v={String(deviceType.data)} />
            </InfoGrid>
        </>
    )
}