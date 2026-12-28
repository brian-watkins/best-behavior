import { Context } from "esbehavior"

declare global {
  var __best_behavior_global_context: GlobalContext | undefined
}

export interface GlobalContext {
  value: any
}

export function provideGlobalContext(globalContextValue: any) {
  globalThis.__best_behavior_global_context = {
    value: globalContextValue,
  }
}

export function globalContext<T>(): Context<T> {
  return {
    init: () => globalThis.__best_behavior_global_context?.value,
  }
}
