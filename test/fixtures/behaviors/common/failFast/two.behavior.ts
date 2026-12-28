import { behavior, effect, example } from "esbehavior"
import { equalTo, expect, is } from "great-expectations"

// Note: The behaviors in this directory are identical so that tests
// do not depend on the order in which the files are discovered.
export default behavior("Fail Fast Behavior", [
  example()
    .description("passes")
    .script({
      observe: [
        effect("it is valid", () => {
          expect(7, is(equalTo(7)))
        }),
      ],
    }),

  example()
    .description("fails")
    .script({
      observe: [
        effect("it is invalid", () => {
          expect(7, is(equalTo(5)))
        }),
      ],
    }),

  example()
    .description("never runs")
    .script({
      observe: [
        effect("it is skipped", () => {
          expect(7, is(equalTo(7)))
        }),
      ],
    }),
])
