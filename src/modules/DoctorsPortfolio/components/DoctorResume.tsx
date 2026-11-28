import { doctorResumes } from "../../../mocks/DoctorResume.mocks"

export const DoctorResume = () => {
    return (
        <div className="w-full px-4 sm:px-6 lg:px-8 py-8 ">
            <div className="max-w-6xl mx-auto ">
                <div className="bg-linear-to-br from-emerald-300 via-white to-emerald-300 rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300">
                    <div className="flex flex-col  md:flex-row items-stretch">
                        {/* Imagen */}
                        <div className="w-full md:w-2/5 shrink-0 overflow-hidden">
                            <img 
                                src="/src/assets/dra_tomografo.jpg" 
                                alt="dra.tomografo" 
                                className="w-full h-full object-cover rounded-2xl md:rounded-none"
                            />
                        </div>

                        {/* Contenido */}
                        <div className="w-full md:w-3/5 flex flex-col justify-center p-6 sm:p-8 md:p-10">
                            <p className=" text-emerald-800 font-semibold text-lg sm:text-3xl mb-2">{doctorResumes[0].prefix} {doctorResumes[0].givenName}</p>
                            <p className="text-emerald-800 font-semibold text-lg sm:text-3xl mb-2"> {doctorResumes[0].familyName}</p>
                            <p className="text-emerald-700 leading-relaxed text-lg sm:text-2xl font-semibold">{doctorResumes[0].heading}</p>
                            <p className="text-emerald-700 leading-relaxed text-lg sm:text-2xl font-semibold">{doctorResumes[0].subHeading}</p>
                            <p className="text-slate-900 leading-relaxed text-sm sm:text-base font-normal">
                                {doctorResumes[0].paragraph}
                            </p>
                            
                            <p className="text-slate-900 leading-relaxed text-sm sm:text-base font-normal mt-4 sm:mt-6">
                                {doctorResumes[0].secondParagraph}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
