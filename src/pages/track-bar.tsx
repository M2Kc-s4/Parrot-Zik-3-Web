import { useFetch } from '../hooks/use-fetch'
import type { ZikClient } from '@/protocol/client'
import { api } from '@/protocol/api'
import { useNotify } from '@/hooks/use-notify'
import { ENDPOINTS } from '@/protocol/endpoints'

type TrackBarProps = {
    client: ZikClient
}

export function TrackBar({ client }: TrackBarProps) {
    const track = useFetch(() => api.audio.trackGet(client))
    useNotify(client, ENDPOINTS.audio.trackGet, track.refetch)

    if (!track.data) return null

    const { playing, title, artist } = track.data
    const hasTrack = title.trim().length > 0

    return (
        <div className={`track-bar ${playing ? 'is-playing' : ''}`}>
            <div className="track-icon">
                {playing ? (
                    <svg viewBox="0 0 24 24" width="18" height="18">
                        <rect x="7" y="5"  width="3" height="14" rx="1" fill="currentColor" />
                        <rect x="14" y="5" width="3" height="14" rx="1" fill="currentColor" />
                    </svg>
                ) : (
                    <svg viewBox="0 0 24 24" width="18" height="18">
                        <rect x="7" y="5" width="3" height="14" rx="1" fill="currentColor" opacity=".45" />
                        <rect x="14" y="5" width="3" height="14" rx="1" fill="currentColor" opacity=".45" />
                    </svg>
                )}
            </div>
            <div className="track-info">
                <div className="track-title">{hasTrack ? title : 'Нет трека'}</div>
                {hasTrack && <div className="track-artist">{artist}</div>}
            </div>
            {playing && <div className="track-eq">
                <span /><span /><span />
            </div>}
        </div>
    )
}