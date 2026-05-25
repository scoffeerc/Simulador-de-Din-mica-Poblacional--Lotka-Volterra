"use client"

import { useLotkaVolterra } from "@/hooks/use-lotka-volterra"
import { ParameterControls } from "@/components/parameter-controls"
import { PopulationChart } from "@/components/population-chart"
import { PhasePlaneChart } from "@/components/phase-plane-chart"
import { EquationsDisplay } from "@/components/equations-display"
import { StatisticsPanel } from "@/components/statistics-panel"
import { TheorySection } from "@/components/theory-section"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  const {
    params,
    result,
    isRunning,
    updateParam,
    runSimulation,
    startAnimation,
    stopAnimation,
    resetParams,
  } = useLotkaVolterra()

  const equilibriumX = params.gamma / params.delta
  const equilibriumY = params.alpha / params.beta

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Modelo Presa-Depredador
              </h1>
              <p className="text-sm text-muted-foreground">
                Simulación del Sistema de Lotka-Volterra
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                Grupo 8
              </Badge>
              <Badge variant="outline" className="border-primary text-primary">
                Análisis Matemático II
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Parameters */}
          <aside className="lg:col-span-3 space-y-6">
            <ParameterControls
              params={params}
              isRunning={isRunning}
              onUpdateParam={updateParam}
              onRunSimulation={runSimulation}
              onStartAnimation={startAnimation}
              onStopAnimation={stopAnimation}
              onResetParams={resetParams}
            />
            
            <StatisticsPanel
              data={result?.data || []}
              equilibriumX={equilibriumX}
              equilibriumY={equilibriumY}
            />
          </aside>

          {/* Main Content - Charts */}
          <section className="lg:col-span-6 space-y-6">
            <PopulationChart data={result?.data || []} />
            <PhasePlaneChart
              data={result?.data || []}
              equilibriumX={equilibriumX}
              equilibriumY={equilibriumY}
            />
          </section>

          {/* Right Sidebar - Equations & Theory */}
          <aside className="lg:col-span-3 space-y-6">
            <EquationsDisplay
              equilibriumX={equilibriumX}
              equilibriumY={equilibriumY}
            />
          </aside>
        </div>

        {/* Theory Section - Full Width */}
        <div className="mt-6">
          <TheorySection />
        </div>

        {/* Footer */}
        <footer className="mt-8 pt-6 border-t border-border">
          <div className="text-center text-sm text-muted-foreground space-y-2">
            <p>
              <strong className="text-foreground">Dinámica de Poblaciones:</strong>{" "}
              Modelo Presa-Depredador de Lotka-Volterra
            </p>
            <p>
              UTN FRBA - Análisis Matemático II | Grupo 8
            </p>
            <p className="text-xs">
              Bibliografía: Boyce & DiPrima - Ecuaciones Diferenciales y Problemas con Valores en la Frontera
            </p>
          </div>
        </footer>
      </div>
    </main>
  )
}
