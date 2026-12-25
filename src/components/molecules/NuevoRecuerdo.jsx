import { useState } from 'react';

// Reduce la foto para que quepa en un documento de Firestore (máximo 1 MB)
async function comprimir(archivo) {
    const foto = await createImageBitmap(archivo);
    for (let lado = 1280; lado >= 480; lado -= 160) {
        const escala = Math.min(1, lado / Math.max(foto.width, foto.height));
        const lienzo = document.createElement('canvas');
        lienzo.width = Math.round(foto.width * escala);
        lienzo.height = Math.round(foto.height * escala);
        lienzo.getContext('2d').drawImage(foto, 0, 0, lienzo.width, lienzo.height);
        const datos = lienzo.toDataURL('image/jpeg', 0.8);
        if (datos.length < 900_000) return datos;
    }
    throw new Error('La foto es demasiado grande');
}

const idDeYouTube = (enlace) =>
    enlace.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/)?.[1];

export default function NuevoRecuerdo({ canciones, onGuardar }) {
    const [aviso, setAviso] = useState('');
    const [ocupado, setOcupado] = useState(false);

    const enviar = async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const foto = f.get('foto');
        const videoId = idDeYouTube(f.get('video'));
        if (!foto.size && !videoId) return setAviso('Elige una foto o pega un enlace de YouTube');

        setOcupado(true);
        setAviso('Guardando…');
        try {
            await onGuardar({
                ...(videoId ? { tipo: 'video', videoId } : { tipo: 'foto', imagen: await comprimir(foto) }),
                texto: f.get('texto'),
                cancionId: f.get('cancion'),
                fecha: f.get('fecha'),
            });
        } catch (error) {
            setAviso(`No se pudo guardar: ${error.message}`);
            setOcupado(false);
        }
    };

    return (
        <form className="nuevo-recuerdo" onSubmit={enviar}>
            <label>Foto<input type="file" name="foto" accept="image/*" /></label>
            <label>o enlace de un video de YouTube<input type="url" name="video" /></label>
            <label>Texto<input type="text" name="texto" maxLength="200" /></label>
            <label>Fecha<input type="date" name="fecha" required /></label>
            <label>Canción de fondo
                <select name="cancion">
                    <option value="">La que esté sonando</option>
                    {canciones.map((c) => <option key={c.id} value={c.id}>{c.titulo}</option>)}
                </select>
            </label>
            <button type="submit" className="boton" disabled={ocupado}>Guardar</button>
            <p>{aviso}</p>
        </form>
    );
}
