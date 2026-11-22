export const USUARIO = {
    nombre: 'Claudia Cortés',
    avatar: '/HOTARU-CHAN.png',
};

export const MOODS = [
    'Relajación', 'Actívate', 'Triste', 'Sueño', 'Romance',
    'Fiesta', 'Viaje diario', 'Para sentirte bien', 'Entrenamiento', 'Concentración',
];

export const VOLVER_A_ESCUCHAR = {
    titulo: 'Volver a escuchar',
    items: [
        {
            id: 101, formato: 'playlist', tipo: 'Playlist',
            titulo: 'Estudio Masivo', subtitulo: 'Claudia Cortés • 192 pistas',
            imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3',
            imagenes: ['/everscape.png', '/AfterHours-TheWeeknd.png', '/Darling, I Tyler, The Creator.png', '/everscape.png'],
        },
        {
            id: 102, formato: 'video', tipo: 'Video',
            titulo: 'Everscape', subtitulo: 'Millsage • 2.6 M de vistas',
            imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3',
        },
        {
            id: 103, formato: 'video', tipo: 'Video',
            titulo: 'Darling, I', subtitulo: 'Tyler, The Creator • 266 M de vistas',
            imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3',
        },
        {
            id: 104, formato: 'cuadrada', tipo: 'Canción', explicito: true,
            titulo: 'In Your Eyes', subtitulo: 'The Weeknd',
            imagen: '/AfterHours-TheWeeknd.png',
        },
        {
            id: 105, formato: 'cuadrada', tipo: 'EP',
            titulo: 'Home', subtitulo: 'Edith Whiskers',
            imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3',
        },
    ],
};

export const SECCIONES_INICIO = [
    {
        id: 'recientes',
        titulo: 'Escuchado recientemente',
        items: [
            { id: 1, tipo: 'Cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },//ME ENCANTA EVERSCAPE ME ENCANTA MILLSAGE
            { id: 5., tipo: 'Cancion', titulo: 'BOKeTE', subtitulo: 'Bad Bunny', imagen: '/BadBunny-DeBiTiRARMaSFOToS.png', audio: '/BADBUNNY-BOKeTE.mp3' },
            { id: 2, tipo: 'Cancion', titulo: 'Crowd Surf Rider', subtitulo: 'Paleneo', imagen: '/Paleneo-Fortissimo.png', audio: '/Paleneo-CrowdSurfRider.mp3' },
            { id: 3, tipo: 'Cancion', titulo: 'Darling, I', subtitulo: 'Tyler, The Creator', imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3' },
            { id: 4, tipo: 'Cancion', titulo: 'Fourth of July', subtitulo: 'Sufjan Stevens', imagen: '/SufjanStevens-Carrie&Lowell.png', audio: '/SufjanStevens-FourthOfJuly.mp3'},
            { id: 6, tipo: 'Cancion', titulo: 'Home', subtitulo: 'Edith Whiskers', imagen: '/EdithWhiskers-HOME.png', audio: '/EdithWhiskers-HOME.mp3' },
            { id: 7, tipo: 'Cancion', titulo: 'あなた', subtitulo: 'Exist † trace', imagen: '/ExistTrace-VIRGIN.png', audio: '/ExistTrace-Anata.mp3' },
            { id: 8, tipo: 'Cancion', titulo: 'Yukiko-san', subtitulo: 'Midori', imagen: '/Midori-YukikoSan.png', audio: '/Midori-YukikoSan.mp3' },
            { id: 9, tipo: 'Cancion', titulo: 'Sophie', subtitulo: 'Ave Mujica', imagen: '/AveMujica-Sophie.png', audio: '/AveMujica-Sophie.mp3' },
            { id: 10, tipo: 'Cancion', titulo: 'KICKBACK', subtitulo: 'Kenshi Yonezu', imagen: '/KenshiYonezu-KICKBACK.png', audio: '/KenshiYonezu-KICKBACK.mp3' },
            { id: 11, tipo: 'Cancion', titulo: 'In Your Eyes', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png', audio: 'InYourEyes-TheWeeknd.mp3' },
        ],
        requiereSesion: true
    },
    { id: 'mixes', titulo: 'Tus mixes', items: [ 
        /* ... */ 
            { id: 1, tipo: 'Cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },
            { id: 2, tipo: 'Cancion', titulo: 'Millsage-Everscape', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png'},
            { id: 3, tipo: 'Cancion', titulo: 'Darling, I', subtitulo: 'Tyler, The Creator', imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3'},
            { id: 4, tipo: 'Cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },
            { id: 5, tipo: 'Cancion', titulo: 'Millsage-Everscape', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png'},
            { id: 6, tipo: 'Cancion', titulo: 'Darling, I', subtitulo: 'Tyler, The Creator', imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3'},
        ],
        requiereSesion: true
    },
    { id: 'recomendaciones', titulo: 'Recomendaciones para ti', items: [ 
        /* ... */ 
            { id: 1, tipo: 'Cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },
            { id: 2, tipo: 'Cancion', titulo: 'Millsage-Everscape', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png'},
            { id: 3, tipo: 'Cancion', titulo: 'Darling, I', subtitulo: 'Tyler, The Creator', imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3'},
            { id: 4, tipo: 'Cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },
            { id: 5, tipo: 'Cancion', titulo: 'Millsage-Everscape', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png'},
            { id: 6, tipo: 'Cancion', titulo: 'Darling, I', subtitulo: 'Tyler, The Creator', imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3'},
        ],
        requiereSesion: true
    },
    { id: 'exitos', titulo: 'Éxitos del momento', items: [ 
        /* ... */
            { id: 1, tipo: 'Cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },
            { id: 2, tipo: 'Cancion', titulo: 'Millsage-Everscape', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png'},
            { id: 3, tipo: 'Cancion', titulo: 'Darling, I', subtitulo: 'Tyler, The Creator', imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3'},
            { id: 4, tipo: 'Cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },
            { id: 5, tipo: 'Cancion', titulo: 'Millsage-Everscape', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png'},
            { id: 6, tipo: 'Cancion', titulo: 'Darling, I', subtitulo: 'Tyler, The Creator', imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3'},
        ],
        requiereSesion: false
    },
    { id: 'nuevos', titulo: 'Nuevos lanzamientos', items: [ 
        /* ... */ 
            { id: 1, tipo: 'Cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },
            { id: 2, tipo: 'Cancion', titulo: 'Millsage-Everscape', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png'},
            { id: 3, tipo: 'Cancion', titulo: 'Darling, I', subtitulo: 'Tyler, The Creator', imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3'},
            { id: 4, tipo: 'Cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },
            { id: 5, tipo: 'Cancion', titulo: 'Millsage-Everscape', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png'},
            { id: 6, tipo: 'Cancion', titulo: 'Darling, I', subtitulo: 'Tyler, The Creator', imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3'},
        ],
        requiereSesion: false
    },
];

export const SECCIONES_EXPLORAR = [
    { id: 'recomendaciones', titulo: 'Recomendaciones para ti', items: [ 
        /* ... */ 
            { id: 1, tipo: 'Cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },
            { id: 2, tipo: 'Cancion', titulo: 'Millsage-Everscape', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png'},
            { id: 3, tipo: 'Cancion', titulo: 'Darling, I', subtitulo: 'Tyler, The Creator', imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3'},
            { id: 4, tipo: 'Cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },
            { id: 5, tipo: 'Cancion', titulo: 'Millsage-Everscape', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png'},
            { id: 6, tipo: 'Cancion', titulo: 'Darling, I', subtitulo: 'Tyler, The Creator', imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3'},
        ]   
    },
    { id: 'exitos', titulo: 'Éxitos del momento', items: [ 
        /* ... */
            { id: 1, tipo: 'Cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },
            { id: 2, tipo: 'Cancion', titulo: 'Millsage-Everscape', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png'},
            { id: 3, tipo: 'Cancion', titulo: 'Darling, I', subtitulo: 'Tyler, The Creator', imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3'},
            { id: 4, tipo: 'Cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },
            { id: 5, tipo: 'Cancion', titulo: 'Millsage-Everscape', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png'},
            { id: 6, tipo: 'Cancion', titulo: 'Darling, I', subtitulo: 'Tyler, The Creator', imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3'},
        ]
    },
    { id: 'nuevos', titulo: 'Nuevos lanzamientos', items: [ 
        /* ... */ 
            { id: 1, tipo: 'Cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },
            { id: 2, tipo: 'Cancion', titulo: 'InYourEyes', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png'},
            { id: 3, tipo: 'Cancion', titulo: 'Darling, I', subtitulo: 'Tyler, The Creator', imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3'},
            { id: 4, tipo: 'Cancion', titulo: 'Everscape', subtitulo: 'Millsage', imagen: '/everscape.png', audio: '/Millsage-Everscape.mp3' },
            { id: 5, tipo: 'Cancion', titulo: 'InYourEyes', subtitulo: 'The Weeknd', imagen: '/AfterHours-TheWeeknd.png'},
            { id: 6, tipo: 'Cancion', titulo: 'Darling, I', subtitulo: 'Tyler, The Creator', imagen: '/Darling, I Tyler, The Creator.png', audio: '/Darling, I Tyler, The Creator.mp3'},
        ] 
    },
]

export const BIBLIOTECA = [

]


export const PLAYLISTS_USUARIO = [
    { id: 1, titulo: 'Estudio Masivo' },
    { id: 5, titulo: 'Navideñas' },
    { id: 2, titulo: '2026' },
    { id: 3, titulo: 'Amor' },
    { id: 4, titulo: 'Bachata' },
    { id: 6, titulo: 'Bad Bunny Temazos' },
    { id: 7, titulo: 'Schlafen' },
    { id: 8, titulo: 'RECAP 2025' },
    { id: 9, titulo: 'Tainy' },
    { id: 10, titulo: 'Triste' },
];
