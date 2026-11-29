import { useState } from "react"
import { questionsList } from "../../../mocks/Questions.mocks";
import { CiCircleChevUp } from "react-icons/ci";


export const CommonQuestion = () => {
    
    const [openQuestionIndex, setOpenQuestionIndex] = useState(0);
    
    const isOpen = (id: number) => openQuestionIndex === questionsList.find(q => q.id === id)?.id ;

    const toggleQuestion = (id: number) => {
        setOpenQuestionIndex(openQuestionIndex === id ? -1 : id);
    };
    return (
        <>
            <div className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                {/* encabezado */}
                <div className="text-center mb-12">
                    <span className="inline-block px-3.5 py-1.5 rounded-full text-sm font-semibold bg-slate-200/70 text-slate-700 mb-3">
                        Resolvemos tus dudas
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
                        Preguntas Frecuentes
                    </h2>
                    <p className="text-base sm:text-lg text-slate-600">
                        Todo lo que necesitas saber antes de tu visita al consultorio
                    </p>
                </div>

                {/* acordeón de preguntas */}
                <div className="space-y-4">
                    {questionsList.map((question) =>{
                        return(
                            <div
                                key={question.id}
                                className={`rounded-2xl border transition-all duration-200 bg-white overflow-hidden
                                            ${isOpen(question.id) 
                                                ? "border-emerald-500/50 shadow-md shadow-emerald-900/5"
                                                : "border-emerald-200/80 hover:border-e-mist-300"}
                                            `}>
                                <button
                                    type="button"
                                    onClick={() => toggleQuestion(question.id)}
                                    aria-expanded={isOpen(question.id)}
                                    className="w-full flex items-center justify-between gap-4
                                        p-5 sm:p-6 text-left focus:outline-none cursor-pointer"
                                    >
                                    <span className={`font-semibold text-base sm:text-lg transition-colors
                                                        ${isOpen(question.id) 
                                                        ? "text-emerald-700" 
                                                        : "text-slate-900"}`
                                                    }
                                    >
                                        {question.question}
                                    </span>
                                    <span className={`w-8 h-8 rounded-full flex items-center
                                        justify-center shrink-0 transition-all duration-300
                                        ${isOpen(question.id) 
                                            ? "bg-emerald-600 text-white rotate-180" 
                                            : "bg-slate-100 text-slate-500"}`
                                        }>
                                            <CiCircleChevUp className="w-5 h-5"/>
                                        </span>
                                </button>                

                                {/* contenido desplegable */}
                                <div className={`grid transition-all duration-300 ease-in-out
                                                ${isOpen(question.id) 
                                                    ? "grid-rows-[1fr] opacity-100" 
                                                    : "grid-rows-[0fr] opacity-0"}`}
                                >
                                    <div className="overflow-hidden">
                                                    <div className="px-5 sm:px-6 pb-6 pt-1 
                                                        text-slate-600 text-sm sm:text-base leading-relaxed
                                                        border-slate-100/80">
                                                        {question.answer}   
                                                    </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

            </div>
        </>
    )
}
