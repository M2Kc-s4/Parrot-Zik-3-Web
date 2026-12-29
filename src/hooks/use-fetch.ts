import { useCallback, useEffect, useState } from 'react'

type Options<T> = {
    onError?: (e: Error) => void
}

export function useFetch<T>(
    fn: () => Promise<T>,
    deps: unknown[] = [],
    options: Options<T> = {},
) {
    const [data, setData] = useState<T | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<Error | null>(null)

    const run = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const value = await fn()
            setData(value)
        } catch (e) {
            const err = e instanceof Error ? e : new Error(String(e))
            setError(err)
            options.onError?.(err)
        } finally {
            setLoading(false)
        }
    }, deps)

    useEffect(() => {
        void run()
    }, [run])

    return { data, loading, error, refetch: run }
}