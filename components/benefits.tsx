import { Card } from "@/components/ui/card"

export function Benefits() {
  return (
    <section id="avantages" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              Pourquoi choisir SenPaiement ?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Nous comprenons les défis des écoles privées au Sénégal. SenPaiement a été conçu pour simplifier la
              gestion financière et améliorer la relation avec les parents d'élèves.
            </p>

            <div className="space-y-6">
              <Card className="p-6 bg-card border-border">
                <h3 className="text-xl font-bold text-foreground mb-2">Pour les écoles</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Réduction du temps de gestion des paiements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Suivi en temps réel des paiements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Moins d'erreurs de comptabilité</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Rapports automatiques pour la direction</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-card border-border">
                <h3 className="text-xl font-bold text-foreground mb-2">Pour les parents</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Paiement rapide et sécurisé via Orange Money</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Confirmation instantanée </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Historique des paiements accessible</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Plus besoin de se déplacer à l'école</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border">
              <img
                src="/african-school-director-using-tablet-dashboard.jpg"
                alt="Directeur d'école utilisant le tableau de bord"
                className="w-full h-auto"
              />
            </div>

            {/* Stats Cards */}
            <div className="absolute -top-6 -right-6 bg-card border border-border rounded-xl p-4 shadow-lg">
              <p className="text-sm text-muted-foreground mb-1">Taux de satisfaction</p>
              <p className="text-3xl font-bold text-secondary">98%</p>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-xl p-4 shadow-lg">
              <p className="text-sm text-muted-foreground mb-1">Écoles partenaires</p>
              <p className="text-3xl font-bold text-primary">50+</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
