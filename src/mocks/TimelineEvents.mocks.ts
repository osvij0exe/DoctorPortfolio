
export interface TimelineEvent {
    id:string;
    direction: TimelineEventDirection;
    year: string;
    title: string;
    event: string;
    imagen?:string;
}


export const timelineEvents: TimelineEvent[] = [
    {
        id: "1",
        direction: "left",
        year: "2012 - 2018",
        title: "Formación Universitaria",
        event: "Realizó sus estudios de Medicina en la universidad Nacional Autónoma de México, donde desarrolló una sólida formación científica y humanística. Durante esta etapa adquirió las bases fundamentales para la atención integral del paciente y fortaleció su interés por las enfermedades cardiovasculares.",
        imagen: "/src/assets/facultad_de_medicina.jpg"
    },
    {
        id: "2",
        direction: "right",
        year: "2019 - 2023",
        title: "Residencia en Cardiología",
        event: "Completó su Residencia Médica en Cardiología en el Instituto Nacional de Cardiología, participando activamente en la evaluación, diagnóstico y tratamiento de pacientes con patologías cardiovasculares complejas. Este periodo consolidó sus habilidades clínicas y su compromiso con la excelencia médica.",
        imagen: "/src/assets/doctora.jpg"
    },          
    {
        id: "3",
        direction: "left",
        year: "2024 - Actualidad",
        title: "Especialista en Cardio-Oncología",
        event: "Actualmente ejerce su práctica médica en el Instituto Nacional de Cardiología, donde brinda atención especializada en cardiología y cardio-oncología. Su labor se enfoca en ofrecer tratamientos personalizados, integrando tecnología avanzada y un enfoque centrado en el bienestar de cada paciente.",
        imagen: "/src/assets/hospital_1.jpg"
    }
];


export type TimelineEventDirection = 'left' | 'right';