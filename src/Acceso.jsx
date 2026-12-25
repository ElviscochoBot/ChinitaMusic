import { useEffect, useState } from 'react';
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './services/firebase.js';
import App from './App.jsx';

const entrar = () => signInWithPopup(auth, new GoogleAuthProvider()).catch(console.error);
const salir = () => signOut(auth);

export default function Acceso() {
    const [sesion, setSesion] = useState({ estado: 'cargando' });

    useEffect(() => onAuthStateChanged(auth, async (user) => {
        if (!user) return setSesion({ estado: 'fuera' });
        setSesion({ estado: 'cargando' });
        try {
            // Las reglas de Firestore solo dejan leer a los correos autorizados
            const snap = await getDoc(doc(db, 'privado', 'config'));
            if (!snap.exists()) throw new Error('Falta el documento privado/config');
            setSesion({ estado: 'dentro', config: snap.data() });
        } catch (e) {
            console.error(e);
            setSesion({ estado: 'denegado' });
        }
    }), []);

    if (sesion.estado === 'dentro') return <App config={sesion.config} onSalir={salir} />;

    return (
        <div style={{ minHeight: '100vh', display: 'grid', placeContent: 'center', gap: 16, textAlign: 'center' }}>
            {sesion.estado === 'cargando' && <p>Cargando…</p>}
            {sesion.estado === 'fuera' && (
                <>
                    <h1>Nuestra música</h1>
                    <button onClick={entrar}>Entrar con Google</button>
                </>
            )}
            {sesion.estado === 'denegado' && (
                <>
                    <p>No se pudo entrar con esta cuenta.</p>
                    <button onClick={salir}>Probar con otra</button>
                </>
            )}
        </div>
    );
}
