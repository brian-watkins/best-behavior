import { funConstant } from "./constants.js"

// here are some comments
// and other stuff

function someUncoveredHelperFunction() {
  return "something-cool"
}

export function addStuff(first: number, second: number): number {
  return first + second + funConstant
}
