export interface Questions{
    id:number;
    question:string;
    answer:string;
}


export const questionsList: Questions[] = [
    {
        id: 1,
        question: "¿Cómo puedo agendar una cita?",
        answer: "Puedes agendar tu consulta de forma rápida y sencilla haciendo clic en cualquiera de los botones de 'Agendar Cita' en esta página, enviando un mensaje directo a nuestro WhatsApp oficial o llamando al teléfono del consultorio en horario de atención."
    },
    {
        id: 2,
        question: "¿Qué debo llevar a mi primera consulta?",
        answer: "Te recomendamos traer una identificación oficial, una lista de los medicamentos o suplementos que tomas actualmente (incluyendo las dosis) y, si cuentas con ellos, los resultados de estudios de laboratorio o recetas médicas de los últimos 6 meses."
    },
    {
        id: 3,
        question: "¿Cuánto dura aproximadamente cada consulta?",
        answer: "La primera consulta suele durar entre 40 y 50 minutos, ya que nos tomamos el tiempo necesario para conocer tu historial médico completo y escucharte con calma. Las consultas de seguimiento tienen una duración aproximada de 30 minutos."
    },
    {
        id: 4,
        question: "¿Aceptan seguros de gastos médicos mayores?",
        answer: "Sí, trabajamos mediante el esquema de reembolso con todas las aseguradoras. Al finalizar tu consulta te entregaremos tu factura electrónica (CFDI) y el informe médico debidamente requisitado para que puedas realizar tu trámite sin inconvenientes."
    },
    {
        id: 5,
        question: "¿Cuáles son los métodos de pago disponibles?",
        answer: "Aceptamos pagos en efectivo, transferencias bancarias electrónicas (SPEI) y todas las tarjetas de crédito y débito (Visa, Mastercard y American Express)."
    },
    {
        id: 6,
        question: "¿Qué pasa si necesito cancelar o reagendar mi cita?",
        answer: "Entendemos que pueden surgir imprevistos. Solo te pedimos que nos avises con al menos 24 horas de anticipación vía WhatsApp o teléfono para poder liberar ese espacio para otro paciente y reagendar tu cita en el horario que mejor te convenga."
    },
    {
        id: 7,
        question: "¿Ofrecen seguimiento después de la consulta?",
        answer: "¡Por supuesto! Si tienes alguna duda puntual sobre cómo tomar tu tratamiento o sobre algún síntoma leve relacionado con tu consulta reciente, puedes comunicarte con nuestro equipo por WhatsApp durante los días posteriores a tu visita. (Nota: Para padecimientos nuevos o urgencias será necesaria una nueva valoración)."
    }
];