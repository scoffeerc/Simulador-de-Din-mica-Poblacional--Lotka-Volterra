"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface EquationsDisplayProps {
  equilibriumX: number
  equilibriumY: number
}

export function EquationsDisplay({ equilibriumX, equilibriumY }: EquationsDisplayProps) {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-foreground">
          Sistema de Ecuaciones de Lotka-Volterra
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main equations */}
        <div className="bg-secondary/50 rounded-lg p-4 space-y-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Ecuación de la Presa:</p>
            <div className="text-lg md:text-xl font-mono text-chart-1">
              dx/dt = αx − βxy
            </div>
          </div>
          
          <div className="border-t border-border pt-4 text-center">
            <p className="text-sm text-muted-foreground mb-2">Ecuación del Depredador:</p>
            <div className="text-lg md:text-xl font-mono text-chart-2">
              dy/dt = −γy + δxy
            </div>
          </div>
        </div>

        {/* Parameter meanings */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground">Significado de los Parámetros:</h4>
          <ul className="text-sm space-y-2 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="font-mono text-chart-1 font-semibold">α</span>
              <span>Tasa de crecimiento natural de las presas</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-chart-2 font-semibold">β</span>
              <span>Tasa de depredación (probabilidad de encuentro)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-chart-2 font-semibold">γ</span>
              <span>Tasa de mortalidad natural del depredador</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-chart-1 font-semibold">δ</span>
              <span>Eficiencia de conversión alimenticia</span>
            </li>
          </ul>
        </div>

        {/* Equilibrium points */}
        <div className="bg-chart-4/10 rounded-lg p-4 space-y-3">
          <h4 className="text-sm font-semibold text-foreground">Puntos de Equilibrio:</h4>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">P₁ (Extinción mutua):</span>
              <span className="font-mono text-foreground">(0, 0)</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">P₂ (Coexistencia):</span>
              <span className="font-mono text-chart-4 font-semibold">
                ({equilibriumX.toFixed(2)}, {equilibriumY.toFixed(2)})
              </span>
            </div>
          </div>
          
          <p className="text-xs text-muted-foreground pt-2 border-t border-border">
            <strong>Centro local:</strong> Las poblaciones oscilan periódicamente 
            alrededor del punto de equilibrio P₂ = (γ/δ, α/β)
          </p>
        </div>

        {/* Conservation law */}
        <div className="bg-secondary/30 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-foreground mb-2">Constante de Movimiento:</h4>
          <div className="text-center font-mono text-sm md:text-base text-primary">
            V(x,y) = δx − γ ln(x) + βy − α ln(y) = C
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Esta función permanece constante a lo largo de las trayectorias
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
