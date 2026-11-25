
import currentOpiQuestions from "./opiquestions";

const cloneQuestionSet = () =>
  currentOpiQuestions.map((question) => ({
    ...question,
    options: question.options ? [...question.options] : undefined,
  }));

const psychOpiQuestionSets = {
  1: cloneQuestionSet(),
  2: cloneQuestionSet(),
  3: cloneQuestionSet(),
};

export default psychOpiQuestionSets;
