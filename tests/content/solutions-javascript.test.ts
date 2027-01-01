import { publishedExercises } from "../support/exercises";
import { runJavaScript } from "../support/javascript-harness";
import { describeSolutions } from "../support/solutions";

describeSolutions(
  "JavaScript exercises",
  publishedExercises("javascript"),
  (source, exercise) => runJavaScript(source, exercise.tests),
);
