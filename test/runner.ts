import { validate } from "esbehavior"
import localBehaviorBehavior from "./localBehavior.behavior.ts"
import browserBehaviorBehavior from "./browserBehavior.behavior.ts"
import loaderBehavior from "./loader.behavior.ts"
import parallelBehaviorBehavior from "./parallelBehavior.behavior.ts"
import consoleLoggerBehavior from "./consoleLogger.behavior.ts"

const summary = await validate(
  [
    localBehaviorBehavior,
    browserBehaviorBehavior,
    loaderBehavior,
    parallelBehaviorBehavior,
    consoleLoggerBehavior,
  ],
  { failFast: true },
)

if (summary.invalid > 0 || summary.skipped > 0) {
  process.exitCode = 1
}
