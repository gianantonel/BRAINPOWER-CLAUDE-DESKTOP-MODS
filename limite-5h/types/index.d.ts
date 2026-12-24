export type Percent = number | null

declare module 'claude-code' {
  interface PluginState {
    /** Porcentaje usado de la ventana de 5 horas; null si todavía no hay lectura. */
    'limite-5h': { percent: Percent }
  }
}
