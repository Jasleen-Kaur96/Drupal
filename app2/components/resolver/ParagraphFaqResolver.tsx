import { FAQ } from "../drupal/FAQ";

type ParagraphFaqProps = {
  id: string;
  heading: string;
  description?: string;
  items: QuestionProps[];
};

type QuestionProps = {
    field_question: string;
    field_answer: {
      processed: string;
    };
  };

export const ParagraphFaqResolver = ({ id, heading, description,items }: ParagraphFaqProps) => {
  const questions = items.map((item: QuestionProps) => {
    const { field_question, field_answer } = item;
    return {
      question: String(field_question),
      answer: String(field_answer.processed),
    };
  });

  return (
    <div className="bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
    <FAQ
      id={id}
      key={id}
      heading={heading}
      description={description || ""}
      questions={questions}
    />
    </div>
  );
};
