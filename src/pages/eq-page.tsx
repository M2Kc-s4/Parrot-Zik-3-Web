import { useEffect, useState } from 'react'
import {
    Card,
    Field,
    FieldLabel,
    SectionTitle,
    Select,
    Spinner,
    Switch,
} from '../ui/ui'
import { EqualizerWheel, thumbToGains, type ThumbValue } from '../ui/equalizer-wheel'
import { SpatialOrbit } from '../ui/spatial-orbit'
import { useFetch } from '../hooks/use-fetch'
import { useDebounce } from '../hooks/use-debounce'
import type { ZikClient } from '@/protocol/client'
import { api } from '@/protocol/api'

type EqPageProps = {
    client: ZikClient
}

export function EqPage({ client }: EqPageProps) {
    const eqEnabled = useFetch(() => api.equalizer.enabledGet(client))
    const thumb = useFetch(() => api.equalizer.thumbGet(client))
    const smartTune = useFetch(() => api.audio.smartTuneGet(client))
    const delay = useFetch(() => api.audio.delayGet(client))
    const soundEffect = useFetch(() => api.soundEffect.get(client))

    const [localThumb, setLocalThumb] = useState<ThumbValue | null>(null)
    const [localAngle, setLocalAngle] = useState<number | null>(null)

    useEffect(() => {
        if (thumb.data) setLocalThumb(thumb.data)
    }, [thumb.data])

    const setThumb = (v: ThumbValue) => {
        setLocalThumb(v)
        setThumbDebounced(v)
    }

    const setThumbDebounced = useDebounce((v: ThumbValue) => {
        const gains = thumbToGains(v.r, v.theta)
        const payload = `${gains.join(',')},${v.r},${v.theta}`
        api.equalizer.thumbSet(client, payload).then(thumb.refetch)
    }, 150)

    useEffect(() => {
        if (soundEffect.data) setLocalAngle(soundEffect.data.angle)
    }, [soundEffect.data])

    const setSpatialAngle = (v: number) => {
        setLocalAngle(v)
        setSpatialAngleDebounced(v)
    }

    const setSpatialAngleDebounced = useDebounce((v: number) => {
        api.soundEffect.angleSet(client, v as 30 | 60 | 90 | 120 | 180)
            .then(soundEffect.refetch)
    }, 150)


    const setEqEnabled = (v: boolean) => {
        api.equalizer.enabledSet(client, v).then(eqEnabled.refetch)
    }

    const setSmartTune = (v: boolean) => {
        api.audio.smartTuneSet(client, v).then(smartTune.refetch)
    }

    const setDelay = (v: string) => {
        api.audio.delaySet(client, Number(v)).then(delay.refetch)
    }

    const setSpatialEnabled = (v: boolean) => {
        api.soundEffect.enabledSet(client, v).then(soundEffect.refetch)
    }

    const setSpatialRoom = (v: string) => {
        api.soundEffect.roomSet(client, v as 'living' | 'silent' | 'jazz' | 'concert').then(soundEffect.refetch)
    }   


    if (
        eqEnabled.data === null ||
        thumb.data === null ||
        smartTune.data === null ||
        delay.data === null ||
        soundEffect.data === null ||
        !localThumb ||
        localAngle === null
    ) return <Spinner />

    return (
        <>
            <Card>
                <Field>
                    <FieldLabel>Эквалайзер</FieldLabel>
                    <Switch checked={eqEnabled.data} onChange={setEqEnabled} />
                </Field>
                <EqualizerWheel value={localThumb} onChange={setThumb} />
            </Card>

            <Card>
                <Field>
                    <FieldLabel>Smart Audio Tune</FieldLabel>
                    <Switch checked={smartTune.data} onChange={setSmartTune} />
                </Field>
                <Field>
                    <FieldLabel>Задержка</FieldLabel>
                    <Select value={String(delay.data)} onChange={setDelay}>
                        <option value="0">0 мс</option>
                        <option value="50">50 мс</option>
                        <option value="100">100 мс</option>
                        <option value="200">200 мс</option>
                    </Select>
                </Field>
            </Card>

            <SectionTitle>Пространственный звук</SectionTitle>
            <Card>
                <SpatialOrbit value={localAngle} onChange={setSpatialAngle} />
                <Field>
                    <FieldLabel>Включён</FieldLabel>
                    <Switch checked={soundEffect.data.enabled} onChange={setSpatialEnabled} />
                </Field>
                <Field>
                    <FieldLabel>Комната</FieldLabel>
                    <Select value={soundEffect.data.roomSize} onChange={setSpatialRoom}>
                        <option value="silent">Silent</option>
                        <option value="living">Living</option>
                        <option value="jazz">Jazz</option>
                        <option value="concert">Concert</option>
                    </Select>
                </Field>
            </Card>
        </>
    )
}