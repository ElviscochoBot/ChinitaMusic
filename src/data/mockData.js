export const SECCIONES_INICIO = [
    {
        id: 'recientes',
        titulo: 'Escuchado recientemente',
        items: [
            { id: 1, tipo: 'cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },
            { id: 2, tipo: 'album', titulo: 'After Hours', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png', audio: '/Millsage-Everscape.mp3'},
        ],
    },
    { id: 'mixes', titulo: 'Tus mixes', items: [ 
        /* ... */ 
    
    ] },
    { id: 'recomendaciones', titulo: 'Recomendaciones para ti', items: [ 
        /* ... */ 
    
    ] },
    { id: 'exitos', titulo: 'Éxitos del momento', items: [ 
        /* ... */
    
    ] },
    { id: 'nuevos', titulo: 'Nuevos lanzamientos', items: [ 
        /* ... */ 
    
    ] },
];

export const CANCIONES = [
    {
        id: 1,
        seccion: 'explorar',
        titulo: 'Everscape',
        artista: 'Millsage',
        imagen: '/everscape.png',
        audio: '/Millsage-Everscape.mp3',
    },
    {
        id: 2,
        seccion: 'explorar',
        titulo: 'In Your Eyes',
        artista: 'The Weeknd',
        imagen: '/AfterHours-TheWeeknd.png',
        audio: '/InYourEyes-TheWeeknd.mp3',
    },
];

export const PLAYLISTS_USUARIO = [
    {
        id: 1,
        titulo: null,
        subtitulo: null,
    },
];