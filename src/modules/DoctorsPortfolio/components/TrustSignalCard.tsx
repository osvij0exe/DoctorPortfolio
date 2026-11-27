import { LuAward } from "react-icons/lu"
import { trustSignalCards } from "../../../mocks/TrustSignalCard.mocks"

export const TrustSignalCrad = () => {
    
    
    
    return (
        <>
        {
            trustSignalCards.map((card) => (
                <div key={card.id} className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-200/70 border border-slate-100 hover:-translate-y-1 hover:bg-emerald-50 transition-all duration-200 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                        <LuAward  className="w-6 h-6"/>
                    </div>
                    <div>
                        <p className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">{card.Title}</p>
                        <p className="text-sm font-semibold text-slate-700 mt-0.5">{card.heading}</p>
                        <p className="text-xs text-slate-500 mt-1">{card.subHeading}</p>
                    </div>
                </div>
            ))
        }
        </>
    )
}
