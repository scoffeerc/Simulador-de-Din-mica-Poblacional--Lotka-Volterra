"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function TheorySection() {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-foreground">
          Fundamento Teórico
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="hipotesis" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-4">
            <TabsTrigger value="hipotesis" className="text-xs sm:text-sm">Hipótesis</TabsTrigger>
            <TabsTrigger value="analisis" className="text-xs sm:text-sm">Análisis</TabsTrigger>
            <TabsTrigger value="euler" className="text-xs sm:text-sm">Método Euler</TabsTrigger>
            <TabsTrigger value="limitaciones" className="text-xs sm:text-sm">Limitaciones</TabsTrigger>
          </TabsList>

          <TabsContent value="hipotesis" className="space-y-4">
            <div className="space-y-3 text-sm">
              <h4 className="font-semibold text-foreground">Hipótesis Simplificativas:</h4>
              
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-primary font-bold">1.</span>
                  <div>
                    <strong className="text-foreground">Recursos de la presa:</strong>{" "}
                    En ausencia de depredadores, la población de presas crece exponencialmente 
                    (Ley de Malthus), asumiendo recursos ilimitados.
                  </div>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">2.</span>
                  <div>
                    <strong className="text-foreground">Sustento del depredador:</strong>{" "}
                    Sin presas, los depredadores mueren exponencialmente por inanición.
                  </div>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">3.</span>
                  <div>
                    <strong className="text-foreground">Tasa de encuentros:</strong>{" "}
                    La probabilidad de interacción es proporcional al producto xy 
                    (movimiento aleatorio y homogéneo).
                  </div>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">4.</span>
                  <div>
                    <strong className="text-foreground">Ecosistema cerrado:</strong>{" "}
                    No hay migración ni factores ambientales externos.
                  </div>
                </li>
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="analisis" className="space-y-4">
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Análisis de Puntos de Equilibrio:</h4>
                <div className="bg-secondary/50 p-3 rounded-lg space-y-2">
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">P₁(0, 0) - Extinción mutua:</strong>{" "}
                    Punto de silla (inestable). Autovalores: λ₁ = α {">"} 0 y λ₂ = -γ {"<"} 0
                  </p>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">P₂(γ/δ, α/β) - Coexistencia:</strong>{" "}
                    Centro local. Autovalores imaginarios puros: λ = ±i√(αγ)
                  </p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-foreground mb-2">Plano de Fases:</h4>
                <p className="text-muted-foreground">
                  Las curvas de nivel V(x,y) = C forman órbitas cerradas elípticas distorsionadas, 
                  demostrando que las poblaciones oscilan periódicamente y de forma perpetua.
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="euler" className="space-y-4">
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Método de Euler:</h4>
                <p className="text-muted-foreground mb-3">
                  Aproximación numérica basada en diferencias finitas para resolver el sistema de EDO:
                </p>
                
                <div className="bg-secondary/50 p-4 rounded-lg font-mono text-sm space-y-2">
                  <p className="text-chart-1">x(t+Δt) ≈ x(t) + (dx/dt)·Δt</p>
                  <p className="text-chart-2">y(t+Δt) ≈ y(t) + (dy/dt)·Δt</p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-foreground mb-2">Iteración Numérica:</h4>
                <div className="bg-secondary/50 p-4 rounded-lg font-mono text-sm space-y-2">
                  <p className="text-chart-1">xₙ₊₁ = xₙ + (αxₙ − βxₙyₙ)·Δt</p>
                  <p className="text-chart-2">yₙ₊₁ = yₙ + (−γyₙ + δxₙyₙ)·Δt</p>
                </div>
                <p className="text-muted-foreground mt-2">
                  Con condiciones iniciales x(0) = x₀ y y(0) = y₀
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="limitaciones" className="space-y-4">
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Limitaciones y Mejoras:</h4>
                
                <div className="space-y-4">
                  <div className="bg-destructive/10 p-3 rounded-lg">
                    <p className="font-semibold text-destructive mb-1">Limitación 1: Crecimiento ilimitado</p>
                    <p className="text-muted-foreground">
                      <strong>Mejora (Modelo logístico):</strong>{" "}
                      dx/dt = αx(1 − x/K) − βxy, donde K es la capacidad de carga.
                    </p>
                  </div>
                  
                  <div className="bg-destructive/10 p-3 rounded-lg">
                    <p className="font-semibold text-destructive mb-1">Limitación 2: Consumo infinito</p>
                    <p className="text-muted-foreground">
                      <strong>Mejora (Holling Tipo II):</strong>{" "}
                      dx/dt = αx − βxy/(1 + ax), donde a es el tiempo de manipulación.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
