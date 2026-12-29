export type AccountUsername = string

export type Battery = {
    state: string
    percent: number
    timeleft: number
}

export type NoiseControl = {
    type: string
    value: number
    autoNc: boolean
}

export type NoiseEnabled = boolean

export type NoisePhoneMode = {
    phoneMode: string
    phoneModeValue: number
}

export type NoiseLevel = {
    internal: number
    external: number
    reduction: number
}

export type EqualizerEnabled = boolean

export type EqualizerThumb = {
    r: number
    theta: number
}

export type PresetBypass = boolean
export type PresetCounter = number
export type PresetCurrent = number

export type SoundEffect = {
    enabled: boolean
    roomSize: string
    angle: number
    mode: string
}

export type SoundEffectMode = string
export type SoundEffectEnabled = boolean
export type SoundEffectAngle = number
export type SoundEffectRoom = string

export type SmartTune = boolean
export type AudioSource = string

export type AudioTrack = {
    playing: boolean
    title: string
    artist: string
    album: string
    genre: string
}

export type AudioDelay = number

export type BluetoothName = string

export type SoftwareTts = boolean

export type SoftwareVersion = {
    sip6: string
    pic: string
    tts: string
}

export type AutoConnection = boolean
export type AutoPowerOff = number
export type HeadDetection = boolean
export type BtAddress = string
export type SystemColor = number
export type SystemTexture = number
export type SystemPi = string
export type DeviceType = number

export type Features = {
    set1: number
    set2: number
}

export type FlightMode = boolean