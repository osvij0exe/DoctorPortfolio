import { FaFacebook, FaHeart, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa"
import { DrLogo } from "./DrLogo"
import { IoIosMail } from "react-icons/io"
import { doctorResumes } from "../../mocks/DoctorResume.mocks"

export const CustomFooter = () => {
    return (
        <>
            <footer className="bg-emerald-900 text-emerald-300 mt-auto border-t border-emerald-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
                        {/* sección datos dra */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2.5 text-white">
                                <DrLogo className="text-white"/>
                            </div>
                            <p className="text-sm text-white leading-relaxed">
                                Atención médica cálida, ética y basada en evidencia científica. Tu bienestar y tranquilidad son nuestra prioridad en cada consulta.
                            </p>
                            {/* redes sociales */}
                            <div className="flex items-center gap-3 pt-2">
                                <a 
                                    href="#"
                                    aria-label="Instagram"
                                    className="w-9 h-9 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                                >
                                    <FaInstagram className="w-4 h-4"/>
                                </a>
                                <a 
                                    href="#"
                                    aria-label="FaceBook"
                                    className="w-9 h-9 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                                >
                                    <FaFacebook className="w-4 h-4"/>
                                </a>
                                <a 
                                    href="#"
                                    aria-label="LinkedIn"
                                    className="w-9 h-9 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                                >
                                    <FaLinkedin className="w-4 h-4"/>
                                </a>
                            </div>
                        </div>
                        
                        {/* enlaces rapidos */}
                        <div>
                            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                                Navegación
                            </h4>
                            <ul className="space-y-2.5 text-sm">
                                <li>
                                    <a 
                                        href="#"
                                        className="text-white hover:text-white transition-colors"
                                    >
                                        Servicios Médicos
                                    </a>
                                </li>
                                <li>
                                    <a 
                                        href="#"
                                        className="text-white hover:text-white transition-colors"
                                    >
                                        Preguntas Frecuentes
                                    </a>
                                </li>
                                <li>
                                    <a 
                                        href="#"
                                        className="text-white hover:text-white transition-colors"
                                    >
                                        Agendar Cita
                                    </a>
                                </li>
                                <li>
                                    <a 
                                        href="#"
                                        className="text-white hover:text-white transition-colors"
                                    >
                                        Horarios y ubicación
                                    </a>
                                </li>
                            </ul>
                        </div>
                        
                        {/* servicios Principales */}
                        <div>
                            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                                Consultas
                            </h4>
                            <ul className="space-y-2.5 text-sm text-white">
                                <li>Consulta Médica General</li>
                                <li>Control de Enfermedades Crónicas</li>
                                <li>Chequeo Preventivo</li>
                                <li>Certificados Médicos</li>
                            </ul>
                        </div>
                        
                        {/* Contacto directo */}
                        <div>
                            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                                Contacto Directo
                            </h4>
                            <ul className="space-y-3 text-sm text-white">
                                <li className="flex items-start gap-2.5">
                                    <FaMapMarkerAlt className="w-4 h-4 text-emerald-500 shrink-0 mt-1"/>
                                    <span>Torre Médica Reforma, Cons. 402, Col. Juárez, CDMX</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <FaPhoneAlt className="w-4 h-4 text-emerald-500 shrink-0 mt-1"/>
                                    <span>+52 (55) 1234-5678</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <IoIosMail className="w-4 h-4 text-emerald-500 shrink-0 mt-1"/>
                                    <span>contacto@clinica.com</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                {/* barra inferior */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mt-12 pt-8 border-t border-emerald-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 text-sm text-white">
                        <p>
                            © {new Date().getFullYear()} {doctorResumes[0].prefix} {doctorResumes[0].givenName} {doctorResumes[0].familyName}. Todos los derechos reservados.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-6">
                            <a href="#" className="hover:text-white transition-colors duration-300">
                                Aviso de Privacidad
                            </a>
                            <a href="#" className="hover:text-white transition-colors duration-300">
                                Términos de servicio
                            </a>
                            <a href="#" className="flex items-center gap-1.5 hover:text-white transition-colors duration-300">
                                Cuidado con <FaHeart className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500"/> para tu salud
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}
