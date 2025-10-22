import { Card } from "@/components/ui/card"

const steps = [
  {
    number: "01",
    title: "Inscription de l'école",
    description: "Le directeur crée un compte et connecte le numéro Orange Money de l'école.",
  },
  {
    number: "02",
    title: "Import et gestion des élèves",
    description: "Importez la liste de vos élèves par classe via un fichier Excel ou CSV, puis attribuez un montant mensuel pour chaque niveau. Les factures pour toute l'année scolaire sont générées automatiquement.",
  },
  {
    number: "03",
    title: "Paiement des parents",
    description: "Les parents se connectent et payent les factures via Orange Money . Les paiements en liquide peuvent être enregistrés pour être pris en compte dans le suivi.",
  },
  {
    number: "04",
    title: "Suivi des paiements",
    description: "L'argent arrive directement sur le compte Orange Money de l'école et vous pouvez consulter la liste des élèves ayant payé, en ligne ou en liquide.",
  },
]

export function HowItWorks() {
  return (
    <section id="comment-ca-marche" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Comment ça marche ?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Quatre étapes simples pour gérer vos élèves et recevoir les paiements
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="p-6 h-full bg-card border-border hover:shadow-lg transition-shadow">
                <div className="text-6xl font-bold text-primary/10 mb-4">{step.number}</div>
                <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </Card>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
