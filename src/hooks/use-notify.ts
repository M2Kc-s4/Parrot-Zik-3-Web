import { useEffect, useRef } from 'react'
import type { ZikClient } from '@/protocol/client'

export function useNotify(client: ZikClient, path: string, handler: () => void) {
    const ref = useRef(handler)
    useEffect(() => { ref.current = handler })
    useEffect(() => client.onNotify(path, () => ref.current()), [client, path])
}