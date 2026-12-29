import type { ZikClient } from './client'
import { ENDPOINTS } from './endpoints'
import type {
    AccountUsername,
    Battery,
    NoiseControl,
    NoiseEnabled,
    NoisePhoneMode,
    NoiseLevel,
    EqualizerEnabled,
    EqualizerThumb,
    PresetBypass,
    PresetCounter,
    PresetCurrent,
    SoundEffect,
    SoundEffectMode,
    SoundEffectEnabled,
    SoundEffectAngle,
    SoundEffectRoom,
    SmartTune,
    AudioSource,
    AudioTrack,
    AudioDelay,
    BluetoothName,
    SoftwareTts,
    SoftwareVersion,
    AutoConnection,
    AutoPowerOff,
    HeadDetection,
    BtAddress,
    SystemColor,
    SystemTexture,
    SystemPi,
    DeviceType,
    Features,
    FlightMode,
} from './types'

const a = (el: Element | null, name: string) => el?.getAttribute(name) ?? ''
const n = (el: Element | null, name: string) => Number(el?.getAttribute(name) ?? 0) || 0
const b = (el: Element | null, name: string) => {
    const v = el?.getAttribute(name)
    return v === 'true' || v === '1'
}

function rootOf(doc: Document): Element {
    const el = doc.documentElement.querySelector(':scope > *')
    if (!el) throw new Error('Пустой ответ')
    return el
}

async function getRoot(c: ZikClient, path: string): Promise<Element> {
    return rootOf(await c.get(path))
}

export const api = {
    account: {
        usernameGet: async (c: ZikClient): Promise<AccountUsername> => {
            const root = await getRoot(c, ENDPOINTS.account.usernameGet)
            return a(root, 'username')
        },
        usernameSet: async (c: ZikClient, username: string) => {
            await c.set(ENDPOINTS.account.usernameSet, username)
        },
    },

    // TODO: undocumented
    appVersionSet: async (c: ZikClient, arg: unknown = '') => {
        await c.set(ENDPOINTS.appVersionSet, arg as string)
    },

    battery: {
        get: async (c: ZikClient): Promise<Battery> => {
            const root = await getRoot(c, ENDPOINTS.battery.get)
            const el = root.querySelector('battery')
            return { state: a(el, 'state'), percent: n(el, 'percent'), timeleft: n(el, 'timeleft') }
        },
    },

    noise: {
        get: async (c: ZikClient): Promise<NoiseControl> => {
            const root = await getRoot(c, ENDPOINTS.noise.get)
            const el = root.querySelector('noise_control')
            return { type: a(el, 'type'), value: n(el, 'value'), autoNc: b(el, 'auto_nc') }
        },
        set: async (c: ZikClient, type: 'anc' | 'aoc' | 'off', value?: 0 | 1 | 2) => {
            await c.set(ENDPOINTS.noise.set, type, value)
        },
        enabledGet: async (c: ZikClient): Promise<NoiseEnabled> => {
            const root = await getRoot(c, ENDPOINTS.noise.enabledGet)
            return b(root.querySelector('noise_control'), 'enabled')
        },
        enabledSet: async (c: ZikClient, enabled: boolean) => {
            await c.set(ENDPOINTS.noise.enabledSet, enabled)
        },
        phoneModeGet: async (c: ZikClient): Promise<NoisePhoneMode> => {
            const root = await getRoot(c, ENDPOINTS.noise.phoneModeGet)
            const el = root.querySelector('noise_control')
            return { phoneMode: a(el, 'phone_mode'), phoneModeValue: n(el, 'phone_mode_value') }
        },
        phoneModeSet: async (c: ZikClient, phoneMode: 'aoc' | 'anc' | 'off', value?: 0 | 1 | 2) => {
            await c.set(ENDPOINTS.noise.phoneModeSet, phoneMode, value)
        },
        autoSet: async (c: ZikClient, enabled: boolean) => {
            await c.set(ENDPOINTS.noise.autoSet, enabled)
        },
        levelGet: async (c: ZikClient): Promise<NoiseLevel> => {
            const root = await getRoot(c, ENDPOINTS.noise.levelGet)
            const el = root.querySelector('noise')
            return { internal: n(el, 'internal'), external: n(el, 'external'), reduction: n(el, 'reduction') }
        },
    },

    equalizer: {
        enabledGet: async (c: ZikClient): Promise<EqualizerEnabled> => {
            const root = await getRoot(c, ENDPOINTS.equalizer.enabledGet)
            return b(root.querySelector('equalizer'), 'enabled')
        },
        enabledSet: async (c: ZikClient, enabled: boolean) => {
            await c.set(ENDPOINTS.equalizer.enabledSet, enabled)
        },
        paramSet: async (c: ZikClient, param: string) => {
            await c.set(ENDPOINTS.equalizer.paramSet, param)
        },
        thumbGet: async (c: ZikClient): Promise<EqualizerThumb> => {
            const root = await getRoot(c, ENDPOINTS.equalizer.thumbGet)
            const el = root.querySelector('thumb_equalizer')
            return { r: n(el, 'r'), theta: n(el, 'theta') }
        },
        thumbSet: async (c: ZikClient, arg: string) => {
            await c.set(ENDPOINTS.equalizer.thumbSet, arg)
        },
    },

    preset: {
        bypassGet: async (c: ZikClient): Promise<PresetBypass> => {
            const root = await getRoot(c, ENDPOINTS.preset.bypassGet)
            return b(root.querySelector('preset'), 'bypass')
        },
        bypassSet: async (c: ZikClient, bypass: boolean) => {
            await c.set(ENDPOINTS.preset.bypassSet, bypass)
        },
        counterGet: async (c: ZikClient): Promise<PresetCounter> => {
            const root = await getRoot(c, ENDPOINTS.preset.counterGet)
            return n(root.querySelector('preset'), 'counter')
        },
        currentGet: async (c: ZikClient): Promise<PresetCurrent> => {
            const root = await getRoot(c, ENDPOINTS.preset.currentGet)
            return n(root.querySelector('preset'), 'id')
        },
        // TODO: undocumented - unknown arg format
        activate: async (c: ZikClient, arg: unknown = '') => {
            await c.set(ENDPOINTS.preset.activate, arg as string)
        },
        // TODO: undocumented - unknown arg format
        clearAll: async (c: ZikClient, arg: unknown = '') => {
            await c.set(ENDPOINTS.preset.clearAll, arg as string)
        },
        // TODO: undocumented - unknown arg format
        download: async (c: ZikClient, arg: unknown = '') => {
            await c.set(ENDPOINTS.preset.download, arg as string)
        },
        // TODO: undocumented - unknown arg format
        cancelProducer: async (c: ZikClient, arg: unknown = '') => {
            await c.set(ENDPOINTS.preset.cancelProducer, arg as string)
        },
        // TODO: undocumented - unknown arg format
        remove: async (c: ZikClient, arg: unknown = '') => {
            await c.set(ENDPOINTS.preset.remove, arg as string)
        },
        // TODO: undocumented - unknown arg format
        save: async (c: ZikClient, arg: unknown = '') => {
            await c.set(ENDPOINTS.preset.save, arg as string)
        },
        // TODO: undocumented - unknown arg format
        synchroStart: async (c: ZikClient, arg: unknown = '') => {
            await c.set(ENDPOINTS.preset.synchroStart, arg as string)
        },
        // TODO: undocumented - unknown arg format
        synchroStop: async (c: ZikClient, arg: unknown = '') => {
            await c.set(ENDPOINTS.preset.synchroStop, arg as string)
        },
    },

    soundEffect: {
        get: async (c: ZikClient): Promise<SoundEffect> => {
            const root = await getRoot(c, ENDPOINTS.soundEffect.get)
            const el = root.querySelector('sound_effect')
            return { enabled: b(el, 'enabled'), roomSize: a(el, 'room_size'), angle: n(el, 'angle'), mode: a(el, 'mode') }
        },
        modeGet: async (c: ZikClient): Promise<SoundEffectMode> => {
            const root = await getRoot(c, ENDPOINTS.soundEffect.modeGet)
            return a(root.querySelector('sound_effect'), 'mode')
        },
        enabledGet: async (c: ZikClient): Promise<SoundEffectEnabled> => {
            const root = await getRoot(c, ENDPOINTS.soundEffect.enabledGet)
            return b(root.querySelector('sound_effect'), 'enabled')
        },
        enabledSet: async (c: ZikClient, enabled: boolean) => {
            await c.set(ENDPOINTS.soundEffect.enabledSet, enabled)
        },
        angleGet: async (c: ZikClient): Promise<SoundEffectAngle> => {
            const root = await getRoot(c, ENDPOINTS.soundEffect.angleGet)
            return n(root.querySelector('sound_effect'), 'angle')
        },
        angleSet: async (c: ZikClient, angle: 30 | 60 | 90 | 120 | 180) => {
            await c.set(ENDPOINTS.soundEffect.angleSet, angle)
        },
        roomGet: async (c: ZikClient): Promise<SoundEffectRoom> => {
            const root = await getRoot(c, ENDPOINTS.soundEffect.roomGet)
            return a(root.querySelector('sound_effect'), 'room_size')
        },
        roomSet: async (c: ZikClient, room: 'living' | 'silent' | 'jazz' | 'concert') => {
            await c.set(ENDPOINTS.soundEffect.roomSet, room)
        },
    },

    audio: {
        smartTuneGet: async (c: ZikClient): Promise<SmartTune> => {
            const root = await getRoot(c, ENDPOINTS.audio.smartTuneGet)
            return b(root.querySelector('smart_audio_tune'), 'enabled')
        },
        smartTuneSet: async (c: ZikClient, enabled: boolean) => {
            await c.set(ENDPOINTS.audio.smartTuneSet, enabled)
        },
        sourceGet: async (c: ZikClient): Promise<AudioSource> => {
            const root = await getRoot(c, ENDPOINTS.audio.sourceGet)
            return a(root.querySelector('source'), 'type')
        },
        trackGet: async (c: ZikClient): Promise<AudioTrack> => {
            const root = await getRoot(c, ENDPOINTS.audio.trackGet)
            const el = root.querySelector('track > metadata')
            return { playing: b(el, 'playing'), title: a(el, 'title'), artist: a(el, 'artist'), album: a(el, 'album'), genre: a(el, 'genre') }
        },
        delayGet: async (c: ZikClient): Promise<AudioDelay> => {
            const root = await getRoot(c, ENDPOINTS.audio.delayGet)
            return n(root.querySelector('delay'), 'value')
        },
        delaySet: async (c: ZikClient, value: number) => {
            await c.set(ENDPOINTS.audio.delaySet, value)
        },
    },

    bluetooth: {
        nameGet: async (c: ZikClient): Promise<BluetoothName> => {
            const root = await getRoot(c, ENDPOINTS.bluetooth.nameGet)
            return a(root, 'friendlyname')
        },
        nameSet: async (c: ZikClient, name: string) => {
            await c.set(ENDPOINTS.bluetooth.nameSet, name)
        },
    },

    software: {
        ttsGet: async (c: ZikClient): Promise<SoftwareTts> => {
            const root = await getRoot(c, ENDPOINTS.software.ttsGet)
            return b(root, 'enabled')
        },
        versionGet: async (c: ZikClient): Promise<SoftwareVersion> => {
            const root = await getRoot(c, ENDPOINTS.software.versionGet)
            return { sip6: a(root, 'sip6'), pic: a(root, 'pic'), tts: a(root, 'tts') }
        },
        // TODO: undocumented - unknown arg format
        downloadSizeSet: async (c: ZikClient, arg: unknown = '') => {
            await c.set(ENDPOINTS.software.downloadSizeSet, arg as string)
        },
        ttsEnable: async (c: ZikClient) => {
            await c.set(ENDPOINTS.software.ttsEnable)
        },
        ttsDisable: async (c: ZikClient) => {
            await c.set(ENDPOINTS.software.ttsDisable)
        },
    },

    system: {
        autoConnectionGet: async (c: ZikClient): Promise<AutoConnection> => {
            const root = await getRoot(c, ENDPOINTS.system.autoConnectionGet)
            return b(root.querySelector('auto_connection'), 'enabled')
        },
        autoConnectionSet: async (c: ZikClient, enabled: boolean) => {
            await c.set(ENDPOINTS.system.autoConnectionSet, enabled)
        },
        autoPowerOffGet: async (c: ZikClient): Promise<AutoPowerOff> => {
            const root = await getRoot(c, ENDPOINTS.system.autoPowerOffGet)
            return n(root.querySelector('auto_power_off'), 'value')
        },
        autoPowerOffSet: async (c: ZikClient, minutes: number) => {
            await c.set(ENDPOINTS.system.autoPowerOffSet, minutes)
        },
        headDetectionGet: async (c: ZikClient): Promise<HeadDetection> => {
            const root = await getRoot(c, ENDPOINTS.system.headDetectionGet)
            return b(root.querySelector('head_detection'), 'enabled')
        },
        headDetectionSet: async (c: ZikClient, enabled: boolean) => {
            await c.set(ENDPOINTS.system.headDetectionSet, enabled)
        },
        btAddressGet: async (c: ZikClient): Promise<BtAddress> => {
            const root = await getRoot(c, ENDPOINTS.system.btAddressGet)
            return a(root.querySelector('bt_address'), 'value')
        },
        colorGet: async (c: ZikClient): Promise<SystemColor> => {
            const root = await getRoot(c, ENDPOINTS.system.colorGet)
            return n(root.querySelector('color'), 'value')
        },
        textureGet: async (c: ZikClient): Promise<SystemTexture> => {
            const root = await getRoot(c, ENDPOINTS.system.textureGet)
            return n(root.querySelector('texture'), 'value')
        },
        piGet: async (c: ZikClient): Promise<SystemPi> => {
            const root = await getRoot(c, ENDPOINTS.system.piGet)
            return a(root, 'pi')
        },
        deviceTypeGet: async (c: ZikClient): Promise<DeviceType> => {
            const root = await getRoot(c, ENDPOINTS.system.deviceTypeGet)
            return n(root.querySelector('device_type'), 'value')
        },
        featuresGet: async (c: ZikClient): Promise<Features> => {
            const root = await getRoot(c, ENDPOINTS.system.featuresGet)
            return { set1: n(root, 'set1'), set2: n(root, 'set2') }
        },
    },

    flightMode: {
        get: async (c: ZikClient): Promise<FlightMode> => {
            const root = await getRoot(c, ENDPOINTS.flightMode.get)
            return b(root, 'enabled')
        },
        enable: async (c: ZikClient) => {
            await c.set(ENDPOINTS.flightMode.enable)
        },
        disable: async (c: ZikClient) => {
            await c.set(ENDPOINTS.flightMode.disable)
        },
    },
}