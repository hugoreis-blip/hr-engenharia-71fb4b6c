import { Star, Check, Award } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Carlos",
      title: "Síndico",
      initials: "C",
      messages: [
        "Desde já muito obrigado pela atenção e controle das manutenções, eu tenho tudo, mas não preciso nem mandar mensagem, já chega bem antes. 😄",
      ],
      time: "17:15",
    },
    {
      name: "Cleide",
      title: "Síndica — Cond. Ed. Suindara",
      initials: "CS",
      messages: [
        "Bom dia. Por favor me encaminhe o boleto e a nota fiscal para eu pagar hoje, antes de viajar.",
        "E muito obrigada pelo atendimento em cima da hora. Abs 🙏",
      ],
      time: "09:34",
    },
    {
      name: "Margarete",
      title: "Síndica",
      initials: "M",
      messages: [
        "Olá, quero agradecer o atendimento referente à reposição da lâmpada do para-raios.",
        "O funcionário foi muito prestativo e atencioso. Att. Margaret",
      ],
      time: "12:29",
    },
    {
      name: "Dino",
      title: "Síndico — Ed. Silva Jardins",
      initials: "D",
      messages: [
        "Gostei dos trabalhos. Muito grato!",
        "Nos falamos na próxima manutenção. 👍",
      ],
      time: "11:28",
    },
    {
      name: "Isabele",
      title: "Síndica — Residencial Álamos",
      initials: "IA",
      messages: [
        "Só para agradecer: os técnicos foram super pontuais, chegaram até antes do horário. Obrigada!",
      ],
      time: "16:17",
    },
    {
      name: "Cliente Pós-venda",
      title: "Administradora de Condomínios",
      initials: "PV",
      messages: [
        "Bom dia! Tudo bem? Pode deixar que mais tarde eu respondo sim o formulário.",
        "Eu que agradeço o atendimento e profissionalismo de sempre. 🙏",
      ],
      time: "11:21",
    },
  ];

  return (
    <section id="depoimentos" className="section-padding bg-secondary/50">
      <div className="container-section">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Conversas Reais
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mt-2 mb-4">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-muted-foreground text-lg">
            Mensagens reais recebidas via WhatsApp de síndicos e administradoras que confiam no nosso trabalho há mais de 20 anos.
          </p>
        </div>

        {/* NPS Score Card */}
        <div className="bg-primary rounded-2xl p-8 mb-12 text-center shadow-lg">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Award className="w-16 h-16 text-accent" />
            <div>
              <p className="text-primary-foreground text-sm uppercase tracking-wider mb-1 font-medium">
                Nota Média de Satisfação
              </p>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-8 h-8 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-primary-foreground text-sm">
                Baseado em avaliações de síndicos e administradoras
              </p>
            </div>
          </div>
        </div>

        {/* WhatsApp-style Conversations */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="rounded-2xl overflow-hidden shadow-card card-hover border border-border/50 bg-card flex flex-col"
            >
              {/* Chat header */}
              <div className="bg-primary text-primary-foreground px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent text-primary flex items-center justify-center font-heading font-bold text-sm shrink-0">
                  {t.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-heading font-bold leading-tight truncate">
                    {t.name}
                  </p>
                  <p className="text-xs text-primary-foreground/70 truncate">
                    {t.title}
                  </p>
                </div>
                <span className="text-[10px] uppercase tracking-wider bg-accent/20 text-accent px-2 py-0.5 rounded-full font-semibold">
                  online
                </span>
              </div>

              {/* Chat body */}
              <div
                className="flex-1 p-4 space-y-2 bg-[hsl(var(--secondary))]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, hsl(var(--muted-foreground) / 0.08) 1px, transparent 0)",
                  backgroundSize: "18px 18px",
                }}
              >
                {t.messages.map((msg, i) => (
                  <div key={i} className="flex">
                    <div className="relative max-w-[90%] bg-card rounded-2xl rounded-tl-sm px-3.5 py-2 shadow-sm">
                      <p className="text-sm text-foreground/90 leading-relaxed">
                        {msg}
                      </p>
                      {i === t.messages.length - 1 && (
                        <span className="text-[10px] text-muted-foreground float-right ml-2 mt-1">
                          {t.time}
                        </span>
                      )}
                    </div>
                  </div>
                ))}

                {/* Our reply bubble */}
                <div className="flex justify-end pt-1">
                  <div className="max-w-[85%] bg-accent/15 border border-accent/30 rounded-2xl rounded-tr-sm px-3.5 py-2 shadow-sm">
                    <p className="text-sm text-foreground/90 leading-relaxed">
                      Obrigado pelo feedback! Conte sempre com a HR Engenharia. ⚡
                    </p>
                    <div className="flex items-center justify-end gap-1 mt-1">
                      <span className="text-[10px] text-muted-foreground">
                        HR Engenharia
                      </span>
                      <Check className="w-3 h-3 text-accent" strokeWidth={3} />
                      <Check className="w-3 h-3 -ml-2 text-accent" strokeWidth={3} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Rating footer */}
              <div className="px-4 py-3 bg-card border-t border-border flex items-center justify-between">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground font-medium">
                  Cliente verificado
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8 italic">
          * Mensagens transcritas de conversas reais via WhatsApp. Sobrenomes e identificações de condomínios preservados por privacidade.
        </p>
      </div>
    </section>
  );
};

export default Testimonials;
