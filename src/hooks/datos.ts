export const DIAS_DE_SEMANA = [
    "Lunes Tarde",
    "Martes Mañana",
    "Martes Tarde",
    "Miércoles Mañana",
    "Miércoles Tarde",
    "Jueves Mañana",
    "Jueves Tarde",
    "Viernes Mañana",
    "Viernes Tarde",
    "Sabado Mañana",
    "Sabado Tarde",
    "Domingo Mañana",
    "Domingo Tarde",
];

export const LISTA_NOMBRES = [
    "Alejandro Prada",
    "Ariel Ramos",
    "Bruno Fernandez",
    "Carlos Perez",
    "Daniel Prada",
    "Ermo Trangoni",
    "Ezequiel Cena",
    "Fredi Ruiz",
    "Gerardo Maidana",
    "German Peralta",
    "Gonzalo Alfonso",
    "Guillermo Areco",
    "Gustavo Gamarra",
    "Horacio Ocampo",
    "Ignacio Nuñez",
    "Ivan Paniagua",
    "Joel Juarez",
    "Jorge Fernandez",
    "Jorge Gamarra",
    "Jose Fernandez",
    "Juan Benegas",
    "Juan Riquelme",
    "Lautaro Alfonso",
    "Matias Roman",
    "Nicolas Nuñez",
    "Pedro Balcaza",
    "Ramon Dorrego",
    "Raul Prada",
    "Walter Paniagua",
    "Tomas Romano",
    "Emanuel Gamarra"
]


export const LISTA_CONDUCTORES = [
    "Joel Juárez",
    "Walter Paniagua",
    "Fredi Ruiz",
    "Pedro Balcaza",
    "Juan Riquelme",
    "Tomás Romano",
    "Alejandro Romano",
    "Gustavo Correa",
    "Ermo Trangoni",
    "Diego Maciel",
    "Matías Gamarra",
    "Ezequiel Cena",
    "Lautaro Alfonso",
    "Horacio Ocampo",
    "Raúl Prada",
    "Alejandro Prada",
    "Ignacio Núñez",
    "Nicolás Núñez",
    "Matías Román",
    "Emanuel Gamarra",
    "Ramón Dorrego",
    "Gerardo Maidana",
    "Gustavo Gamarra",
    "Juan Benegas",
    "Jorge Fernández",
    "José Fernández",
    "Guillermo Areco",
    "Carlos Pérez",
]



export const NOMBRAMIENTOS = [
    "Anciano",
    "Siervo Ministerial",
    "Precursor Regular",
    "Precursor Auxiliar(de continuo)",
    "Publicador",
    "Publicador no Bautizado",
] as const

export type Nombramiento = (typeof NOMBRAMIENTOS)[number]

export type DatosUsuarioValidados = {
    nombre: string
    congregacion: string
    nombramiento: Nombramiento
}
