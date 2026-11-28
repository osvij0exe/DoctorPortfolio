import { BsClipboard2Heart, BsFillClipboardHeartFill } from 'react-icons/bs';
import { MdOutlineMonitorHeart } from 'react-icons/md';
import { RiHeartPulseFill } from 'react-icons/ri';
import type { IconType } from 'react-icons';

export interface DoctorServices{
    id: number;
    title:string;
    description: string;
    details: Details[];
    duration: string;
    icon: IconType;
}

export interface Details{
    id: number;
    text: string;   
}

export const doctorServices: DoctorServices[] = [
    {
        id: 1,
        icon: RiHeartPulseFill,
        title: "Consulta Médica General y de Valoración",
        description: "Evaluación completa de tu estado de salud actual. Ideal para tratar padecimientos agudos (infecciones respiratorias, gastrointestinales, dolores musculares), resolver dudas médicas y recibir orientación oportuna.",
        details: [
            { id: 1, text: "Revisión clínica detallada" },
            { id: 2, text: "Toma de signos vitales" },
            { id: 3, text: "Diagnóstico y tratamiento personalizado" }
        ],
        duration: "30 mins - 1 hour",
    },
    {
        id: 2,
        icon: BsFillClipboardHeartFill,
        title: "Consulta de Especialidad",
        description: "Atención médica especializada para el manejo de condiciones crónicas o complejas. Ideal para seguimiento de enfermedades específicas y planificación de tratamientos avanzados.",
        details: [
            { id: 1, text: "Evaluación especializada" },
            { id: 2, text: "Revisión de historial médico" },
            { id: 3, text: "Plan de tratamiento individualizado" }
        ],
        duration: "45 mins - 1 hour"
    },
    {
        id: 3,
        icon: MdOutlineMonitorHeart,
        title: "Consulta de Seguimiento",
        description: "Revisión periódica para monitorear la evolución de tu salud y ajustar tratamientos según sea necesario.",
        details: [
            { id: 1, text: "Evaluación de progreso" },
            { id: 2, text: "Ajuste de tratamiento" },
            { id: 3, text: "Recomendaciones preventivas" }
        ],
        duration: "30 mins - 45 mins"
    },
    {
        id: 4,
        icon: BsClipboard2Heart,
        title: "Consulta de Urgencias",
        description: "Atención inmediata para situaciones médicas urgentes que requieren intervención rápida.",
        details: [
            { id: 1, text: "Evaluación rápida" },
            { id: 2, text: "Estabilización del paciente" },
            { id: 3, text: "Derivación a especialistas si es necesario" }
        ],
        duration: "15 mins - 30 mins"
    }
];  