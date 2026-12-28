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


export type DatosUsuarioValidados = {
    nombre: string
    congregacion: string
}

export const Datos_User_Session = {
    // Cuenta
    aprobado: "aprobado",
    suspendido: "suspendido",
    
    // Roles
    servicio: "servicio",
    mantenimiento: "mantenimiento",
    admin: "admin",
    user: "user",

    // En que campo esta

    todo: "predicacion_reunion",
    salida: "predicacion",
    reunion: "reunion",
    nada: "no_participa",

    // Nombramientos
    sv: "Siervo Ministerial",
    anciano: "Anciano",
    publi: "Publicador",
    pa: "Precursor Auxiliar", 
    pr: "Precursor Regular",
    pnb: "Publicador no Bautizado"
} as const