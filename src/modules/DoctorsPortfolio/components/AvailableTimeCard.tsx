import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa"
import { TbClockHour4 } from "react-icons/tb"
import { AnchorButton } from "../../../components/ui/AnchorButton"

export const AvailableTimeCard = () => {
    return (
        <>
        <div className="w-full bg-linear-to-br from-emerald-300 via-white to-emerald-300 py-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm
                        border border-slate-200/80 flex flex-1 flex-col justify-between">
                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-10 h-10 rounded-xl 
                                    bg-emerald-50 text-emerald-600 flex items-center justify-center">
                                        <TbClockHour4 className="w-5 h-5"/>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">
                                        Horarios de Atención
                                    </h3>
                                    <p className="text-xs text-slate-500">
                                        Consulta presencial
                                    </p>
                                </div>
                            </div>
                            
                            <ul className="space-y-3.5 text-sm">
                                <li className="flex items-center justify-between 
                                pb-3 border-b border-slate-100">
                                    <span className="font-medium text-slate-700">
                                        Lunes a Viernes
                                    </span>
                                    <span className="font-semibold text-emerald-700 bg-emerald-50 
                                    px-3 py-1 rounded-lg">
                                        09:00 AM - 07:00 PM
                                    </span>
                                </li>

                                <li className="flex items-center justify-between 
                                pb-3 border-b border-slate-100">
                                    <span className="font-medium text-slate-700">
                                        Sábado
                                    </span>
                                    <span className="font-semibold text-emerald-700 bg-emerald-50 
                                    px-3 py-1 rounded-lg">
                                        09:00 AM - 02:00 PM
                                    </span>
                                </li>

                                <li className="flex items-center justify-between 
                                pb-3 border-b border-slate-100">
                                    <span className="font-medium text-slate-700">
                                        Domingos y Festivos
                                    </span>
                                    <span className="font-semibold text-slate-400 bg-slate-200 
                                    px-3 py-1 rounded-lg">
                                        Cerrado
                                    </span>
                                </li>
                                <li className="flex items-center justify-between pb-3 border-b border-slate-100">
                                    <AnchorButton leftIcon={<FaPhoneAlt className="w-4 h-4 text-white-100 shrink-0"/>} buttonNameValue="contactar"/>
                                    
                                </li>
                            </ul>
                            {/* ubicacion rapida */}
                            <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5 text-sm text-slate-600">
                                <div className="flex items-start gap-2.5">
                                    <FaMapMarkerAlt className="w-4 h-4 text-emerald-600 shrink-0 mt-1"/>
                                    <span>
                                        Torre Médica Reforma, Piso 4, Consultorio 402. Col. Juárez, CDMX.
                                    </span>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <FaPhoneAlt className="w-4 h-4 text-emerald-600 shrink-0"/>
                                    <span>
                                        +52 (55) 1234-5678
                                    </span>
                                </div>
                            </div>
                    </div>

            </div>

        </div>

        </>
    )
}
