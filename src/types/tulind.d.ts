// types/tulind.d.ts

declare module 'tulind' {
  export const version: string
  namespace indicators {
    namespace sma {
      function indicator(
        close: [number[]],
        params: [number],
        callback: (err: Error | null, results: number[]) => void
      ): void
    }
  }
}
