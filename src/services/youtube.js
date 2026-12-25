const API = 'https://www.googleapis.com/youtube/v3/playlistItems';

// Lee todas las canciones de la playlist (la API entrega de 50 en 50)
export async function cargarPlaylist(playlistId, apiKey) {
    const canciones = new Map();
    let pageToken = '';

    do {
        const params = new URLSearchParams({
            part: 'snippet', maxResults: '50', playlistId, key: apiKey, pageToken,
        });
        const res = await fetch(`${API}?${params}`);
        const datos = await res.json();
        if (!res.ok) throw new Error(datos.error?.message ?? 'No se pudo leer la playlist');

        for (const { snippet } of datos.items) {
            // Los videos borrados o privados vienen sin canal
            if (!snippet.videoOwnerChannelTitle) continue;
            const videoId = snippet.resourceId.videoId;
            canciones.set(videoId, {
                id: videoId,
                videoId,
                tipo: 'Canción',
                titulo: snippet.title,
                subtitulo: snippet.videoOwnerChannelTitle.replace(/ - Topic$/, ''),
                imagen: (snippet.thumbnails.medium ?? snippet.thumbnails.default)?.url,
            });
        }
        pageToken = datos.nextPageToken ?? '';
    } while (pageToken);

    return [...canciones.values()];
}
