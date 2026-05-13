"use client"

import { useState, useCallback, useRef, useEffect } from "react"

export interface SimulationParams {
  alpha: number // Tasa de crecimiento de la presa
  beta: number // Tasa de depredación
  gamma: number // Tasa de mortalidad del depredador
  delta: number // Tasa de conversión alimenticia
  x0: number // Población inicial de presas
  y0: number // Población inicial de depredadores
  dt: number // Paso temporal
  totalTime: number // Tiempo total de simulación
}

export interface SimulationPoint {
  t: number
  x: number
  y: number
}

export interface SimulationResult {
  data: SimulationPoint[]
  equilibriumX: number
  equilibriumY: number
}

const DEFAULT_PARAMS: SimulationParams = {
  alpha: 1.0,
  beta: 0.1,
  gamma: 1.5,
  delta: 0.075,
  x0: 10,
  y0: 5,
  dt: 0.01,
  totalTime: 50,
}

export function useLotkaVolterra() {
  const [params, setParams] = useState<SimulationParams>(DEFAULT_PARAMS)
  const [result, setResult] = useState<SimulationResult | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const animationRef = useRef<number | null>(null)
  const dataRef = useRef<SimulationPoint[]>([])

  // Método de Euler para resolver el sistema de EDO
  const simulate = useCallback((p: SimulationParams): SimulationPoint[] => {
    const data: SimulationPoint[] = []
    let x = p.x0
    let y = p.y0
    const steps = Math.floor(p.totalTime / p.dt)

    for (let i = 0; i <= steps; i++) {
      const t = i * p.dt
      
      // Solo guardar cada 10 pasos para reducir datos
      if (i % 10 === 0) {
        data.push({ t, x: Math.max(0, x), y: Math.max(0, y) })
      }

      // Ecuaciones de Lotka-Volterra usando método de Euler
      const dxdt = p.alpha * x - p.beta * x * y
      const dydt = -p.gamma * y + p.delta * x * y

      x = x + dxdt * p.dt
      y = y + dydt * p.dt

      // Evitar valores negativos
      x = Math.max(0, x)
      y = Math.max(0, y)
    }

    return data
  }, [])

  // Calcular puntos de equilibrio
  const calculateEquilibrium = useCallback((p: SimulationParams) => {
    // Punto de equilibrio de coexistencia: (γ/δ, α/β)
    const equilibriumX = p.gamma / p.delta
    const equilibriumY = p.alpha / p.beta
    return { equilibriumX, equilibriumY }
  }, [])

  // Ejecutar simulación completa
  const runSimulation = useCallback(() => {
    const data = simulate(params)
    const { equilibriumX, equilibriumY } = calculateEquilibrium(params)
    setResult({ data, equilibriumX, equilibriumY })
    dataRef.current = data
    setCurrentStep(data.length - 1)
  }, [params, simulate, calculateEquilibrium])

  // Animación paso a paso
  const startAnimation = useCallback(() => {
    if (dataRef.current.length === 0) {
      const data = simulate(params)
      const { equilibriumX, equilibriumY } = calculateEquilibrium(params)
      dataRef.current = data
      setResult({ data: [], equilibriumX, equilibriumY })
    }
    
    setIsRunning(true)
    setCurrentStep(0)
  }, [params, simulate, calculateEquilibrium])

  const stopAnimation = useCallback(() => {
    setIsRunning(false)
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }
  }, [])

  const resetSimulation = useCallback(() => {
    stopAnimation()
    setResult(null)
    setCurrentStep(0)
    dataRef.current = []
  }, [stopAnimation])

  // Efecto para animar
  useEffect(() => {
    if (!isRunning || dataRef.current.length === 0) return

    let lastTime = 0
    const FRAME_INTERVAL = 50 // 50ms entre frames para animación más visible
    const POINTS_PER_FRAME = 3 // Agregar 3 puntos por frame
    
    const animate = (timestamp: number) => {
      if (timestamp - lastTime > FRAME_INTERVAL) {
        setCurrentStep(prev => {
          const next = Math.min(prev + POINTS_PER_FRAME, dataRef.current.length - 1)
          if (next >= dataRef.current.length - 1) {
            setIsRunning(false)
            // Mostrar todos los datos al finalizar
            const { equilibriumX, equilibriumY } = calculateEquilibrium(params)
            setResult({
              data: dataRef.current,
              equilibriumX,
              equilibriumY,
            })
            return dataRef.current.length - 1
          }
          
          const { equilibriumX, equilibriumY } = calculateEquilibrium(params)
          setResult({
            data: dataRef.current.slice(0, next + 1),
            equilibriumX,
            equilibriumY,
          })
          
          return next
        })
        lastTime = timestamp
      }
      
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isRunning, calculateEquilibrium, params])

  const updateParam = useCallback(<K extends keyof SimulationParams>(
    key: K,
    value: SimulationParams[K]
  ) => {
    setParams(prev => ({ ...prev, [key]: value }))
  }, [])

  const resetParams = useCallback(() => {
    setParams(DEFAULT_PARAMS)
    resetSimulation()
  }, [resetSimulation])

  return {
    params,
    result,
    isRunning,
    currentStep,
    totalSteps: dataRef.current.length,
    updateParam,
    runSimulation,
    startAnimation,
    stopAnimation,
    resetSimulation,
    resetParams,
  }
}
