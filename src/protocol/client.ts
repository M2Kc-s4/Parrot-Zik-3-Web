import { Queue } from './queue'

const UUID = '8b6814d3-6ce7-4498-9700-9312c1711f64'

export type Arg = string | number | boolean

type Pending = {
    resolve: (d: Document) => void
    reject: (e: Error) => void
}

export class ZikClient {
    onDisconnect: () => void = () => {}

    private readonly reader: ReadableStreamDefaultReader<Uint8Array>
    private readonly writer: WritableStreamDefaultWriter<Uint8Array>
    private buffer: number[] = []
    private queue = new Queue<Pending>()
    private disconnected = false

    private listeners = new Map<string, Set<() => void>>()

    onNotify(path: string, handler: () => void) {
        const set = this.listeners.get(path) ?? new Set<() => void>()
        this.listeners.set(path, set.add(handler))
        return () => { set.delete(handler) }
    }

    private constructor(private readonly port: SerialPort) {
        if (!port.readable || !port.writable) throw new Error('Порт недоступен')
        this.reader = port.readable.getReader()
        this.writer = port.writable.getWriter()
        void this.listen()
    }

    static async connect(): Promise<ZikClient> {
        const ports = await navigator.serial.getPorts()
        const port = ports[0] ?? await navigator.serial.requestPort({
            allowedBluetoothServiceClassIds: [UUID],
            filters: [{ bluetoothServiceClassId: UUID }],
        })

        await port.open({ baudRate: 9600 })
        if (!port.readable || !port.writable) throw new Error('Порт недоступен')

        const writer = port.writable.getWriter()
        const reader = port.readable.getReader()
        await writer.write(Uint8Array.of(0x00, 0x03, 0x00))
        let got = 0
        while (got < 3) {
            const { value, done } = await reader.read()
            if (done) throw new Error('Соединение закрыто')
            got += value.length
        }
        reader.releaseLock()
        writer.releaseLock()

        return new ZikClient(port)
    }

    async disconnect() {
        if (this.disconnected) return
        this.disconnected = true

        while (this.queue.hasMore) {
            this.queue.shift?.reject(new Error('Соединение закрыто'))
        }

        await this.reader.cancel().catch(() => {})
        this.reader.releaseLock()
        this.writer.releaseLock()
        await this.port.close().catch(() => {})
        this.onDisconnect()
    }

    get(path: string): Promise<Document> {
        return this.send(`GET ${path}`)
    }

    set(path: string, arg?: Arg, value?: Arg): Promise<Document> {
        const q = arg === undefined
            ? ''
            : value === undefined
                ? `?arg=${String(arg)}`
                : `?arg=${String(arg)}&value=${String(value)}`
            
        return this.send(`SET ${path}${q}`)
    }

    private async send(command: string): Promise<Document> {
        if (this.disconnected) throw new Error('Нет подключения')

        const text = new TextEncoder().encode(command)
        const len = text.length + 3

        const entry: Pending = { resolve: () => {}, reject: () => {} }
        const answer = new Promise<Document>((resolve, reject) => {
            entry.resolve = resolve
            entry.reject = reject
            this.queue.push(entry)
        })


        this.writer
            .write(Uint8Array.of(len >> 8, len & 0xff, 0x80, ...text))
            .catch(e => entry.reject(e instanceof Error ? e : new Error(String(e))))

        return answer
    }

    private async read(n: number) {
        while (this.buffer.length < n) {
            if (this.disconnected) throw new Error('Соединение закрыто')
            const { value, done } = await this.reader.read()
            if (done) throw new Error('Соединение закрыто')
            this.buffer.push(...value)
        }
        return Uint8Array.from(this.buffer.splice(0, n))
    }

    private async listen() {
        try {
            while (!this.disconnected) {
                const [hi, lo] = await this.read(2)
                const body = await this.read(((hi! << 8) | lo!) - 2)
                const xml = new TextDecoder().decode(body.slice(5))
                const doc = new DOMParser().parseFromString(xml, 'text/xml')
                const root = doc.documentElement
                const notify = root.tagName === 'notify' ? root : root.querySelector('notify')
                if (notify) {
                    const path = notify.getAttribute('path') ?? ''
                    console.log('<= notify', path)
                    this.listeners.get(path)?.forEach(h => h())
                }

                if (root.tagName === 'answer') {
                    const pending = this.queue.shift
                    if (root.getAttribute('error') === 'true') {
                        pending?.reject(new Error(`Отказ: ${root.getAttribute('path')}`))
                    } else {
                        pending?.resolve(doc)
                    }
                }
            }
        } catch {
            await this.disconnect()
        }
    }
}