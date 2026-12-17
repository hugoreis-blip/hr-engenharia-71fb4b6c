import { CalendarDays } from "lucide-react";

const AnnouncementBar = () => {
  // Faixa anterior preservada para reativação em janeiro:
  // const mobileText = "⚠️ ALERTA: TEMPORADA DE CHUVAS E RAIOS. Proteja seu patrimônio, agende a manutenção preventiva do para-raios agora!";
  // const desktopText = mobileText;
  // return (
  //   <div className="bg-destructive text-destructive-foreground py-2 overflow-hidden sticky top-0 z-50">
  //     <div className="md:hidden animate-marquee whitespace-nowrap">
  //       <span className="mx-4 font-semibold">{mobileText}</span>
  //       <span className="mx-4 font-semibold">{mobileText}</span>
  //     </div>
  //     <div className="hidden md:block animate-marquee-slow whitespace-nowrap">
  //       <span className="mx-4 font-semibold">{desktopText}</span>
  //       <span className="mx-4 font-semibold">{desktopText}</span>
  //     </div>
  //   </div>
  // );

  return (
    <div
      role="region"
      aria-label="Aviso de recesso"
      className="sticky top-0 z-[60] bg-accent text-navy-dark shadow-sm"
    >
      <div className="container-section flex items-start justify-center gap-2 py-3 sm:items-center">
        <CalendarDays aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0 sm:h-5 sm:w-5" />
        <p className="min-w-0 whitespace-normal break-words text-center text-xs font-semibold leading-relaxed sm:text-sm">
          AVISO DE RECESSO: Estaremos em férias coletivas de 22/12 a 03/01. Deixe sua mensagem no WhatsApp — retornaremos em 04/01!
        </p>
      </div>
    </div>
  );
};

export default AnnouncementBar;
