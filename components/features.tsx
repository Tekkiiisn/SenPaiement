import { Card } from "@/components/ui/card"
import { Smartphone, Users, BarChart3, Shield, Upload, Bell } from "lucide-react"

const features = [
  {
    icon: Smartphone,
    title: "Paiement Orange Money",
    description:
      "Les parents paient directement via Orange Money. L'argent arrive instantanément sur le compte de l'école.",
  },
  {
    icon: Upload,
    title: "Import en masse",
    description: "Importez la liste complète de vos élèves par classe en quelques clics via un fichier Excel ou CSV.",
  },
  {
    icon: Users,
    title: "Gestion des élèves",
    description: "Visualisez tous vos élèves, leurs classes, et l'état de leurs paiements en temps réel.",
  },
  {
    icon: BarChart3,
    title: "Tableau de bord",
    description: "Suivez les statistiques de paiement, les retards, et générez des rapports détaillés.",
  },
  {
    icon: Shield,
    title: "Sécurité maximale",
    description: "Transactions sécurisées et conformes aux normes bancaires. Vos données sont protégées.",
  },
  {
    icon: Bell,
    title: "Notifications automatiques",
    description: "Parents et directeurs reçoivent des notifications SMS pour chaque transaction effectuée.",
  },
]

export function Features() {
  return (
    <section id="fonctionnalites" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Tout ce dont vous avez besoin
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Une plateforme complète pour gérer les paiements de votre école en toute simplicité
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow bg-card border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
