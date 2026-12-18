
import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  Smartphone,
} from "lucide-react";
import dayjs from "dayjs";

export function Preview({ survey }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [comments, setComments] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentTime, setCurrentTime] = useState(dayjs());

  const questions = survey.questions || [];
  const styling = survey.styling;
  const settings = survey.settings;

  const totalQuestions = questions.length;
  const question = questions[currentQuestion];

  // Update phone clock every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(dayjs());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // Reset preview when survey questions are removed
  useEffect(() => {
    if (currentQuestion >= questions.length) {
      setCurrentQuestion(Math.max(0, questions.length - 1));
    }
  }, [questions.length, currentQuestion]);

  const progress =
    totalQuestions > 0
      ? ((currentQuestion + 1) / totalQuestions) * 100
      : 0;

  // Save an answer
  const handleAnswer = (questionId, value) => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [questionId]: value,
    }));
  };

  // Handle checkbox selection
  const handleCheckbox = (questionId, option) => {
    const currentAnswers = answers[questionId] || [];

    const updatedAnswers = currentAnswers.includes(option)
      ? currentAnswers.filter((item) => item !== option)
      : [...currentAnswers, option];

    handleAnswer(questionId, updatedAnswers);
  };

  // Validate current question
  const isCurrentQuestionValid = () => {
    if (!question) return false;

    if (!question.required) return true;

    const answer = answers[question.id];

    if (question.type === "checkbox") {
      return Array.isArray(answer) && answer.length > 0;
    }

    return typeof answer === "string" && answer.trim().length > 0;
  };

  // Move to next question or submit
  const handleNext = () => {
    if (!isCurrentQuestionValid()) {
      alert("Please answer this question before continuing.");
      return;
    }

    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((previous) => previous + 1);
    } else {
      setIsSubmitted(true);
    }
  };

  // Move to previous question
  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
    }
  };

  // Restart survey
  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setComments({});
    setIsSubmitted(false);
  };

  const primaryColor = styling?.primaryColor || "#0d9488";
  const backgroundColor = styling?.backgroundColor || "#ffffff";
  const textColor = styling?.textColor || "#1e293b";

  const fontSize = {
    small: "text-sm",
    medium: "text-base",
    large: "text-lg",
  }[styling?.fontSize || "medium"];

  const optionStyle = styling?.optionStyle || "bordered";

  const getOptionClass = (selected) => {
    if (optionStyle === "filled") {
      return selected
        ? "border-2"
        : "border border-transparent bg-slate-50 hover:bg-slate-100";
    }

    if (optionStyle === "minimal") {
      return selected
        ? "border-b-2"
        : "border-b border-slate-200 hover:bg-slate-50";
    }

    return selected
      ? "border-2"
      : "border border-slate-200 hover:border-slate-300";
  };

  // No questions screen
  if (totalQuestions === 0) {
    return (
      <PreviewLayout>
        <div className="text-center p-6">
          <Smartphone
            size={35}
            className="mx-auto text-slate-400 mb-4"
          />
          <h2 className="font-bold text-slate-800">
            No Questions Yet
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Add questions from the Content Editor to preview your survey.
          </p>
        </div>
      </PreviewLayout>
    );
  }

  return (
    <PreviewLayout>
      <div
        className="min-h-full flex flex-col"
        style={{
          backgroundColor,
          color: textColor,
        }}
      >
        {/* Phone Status Bar */}
        <div className="flex items-center justify-between px-5 py-3 text-xs font-semibold">
          <span>
            {settings?.showClock !== false
              ? currentTime.format("h:mm")
              : ""}
          </span>

          <div className="flex items-center gap-1">
            <span>● ● ●</span>
            <span className="ml-2">100%</span>
          </div>
        </div>

        {/* Survey Header */}
        <div className="px-5 pt-5 pb-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">
                {survey.title || "Untitled Survey"}
              </h2>

              <p className="text-sm opacity-70 mt-2">
                {survey.description}
              </p>
            </div>

            {settings?.closeButton && (
              <button
                className="p-1 opacity-60"
                title="Close preview"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        {settings?.showProgress !== false && (
          <div className="px-5 mb-5">
            <div className="flex items-center justify-between text-xs opacity-60 mb-2">
              <span>
                Question {currentQuestion + 1} of {totalQuestions}
              </span>

              <span>{Math.round(progress)}%</span>
            </div>

            <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progress}%`,
                  backgroundColor: primaryColor,
                }}
              />
            </div>
          </div>
        )}

        {/* Question Area */}
        <div className="px-5 flex-1">
          {isSubmitted ? (
            <div className="min-h-[350px] flex flex-col items-center justify-center text-center">
              <div
                className="h-16 w-16 rounded-full flex items-center justify-center mb-5"
                style={{
                  backgroundColor: `${primaryColor}20`,
                  color: primaryColor,
                }}
              >
                <CheckCircle2 size={35} />
              </div>

              <h2 className="text-2xl font-bold">
                {survey.thankYou?.enabled
                  ? survey.thankYou.title
                  : "Survey Completed!"}
              </h2>

              <p className="text-sm opacity-70 mt-3 leading-6">
                {survey.thankYou?.enabled
                  ? survey.thankYou.description
                  : "Thank you for completing this survey."}
              </p>

              <button
                onClick={handleRestart}
                className="mt-7 px-6 py-3 rounded-xl text-white text-sm font-semibold"
                style={{ backgroundColor: primaryColor }}
              >
                {survey.thankYou?.buttonText || "Start Again"}
              </button>
            </div>
          ) : (
            <>
              {/* Question Heading */}
              <div className="mb-6">
                <p
                  className="text-xs font-semibold uppercase tracking-wider mb-3"
                  style={{ color: primaryColor }}
                >
                  Question {currentQuestion + 1}
                </p>

                <h3 className={`font-bold leading-7 ${fontSize}`}>
                  {question.question}
                  {question.required && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </h3>
              </div>

              {/* Multiple Choice */}
              {question.type === "multiple-choice" && (
                <div className="space-y-3">
                  {question.options.map((option, index) => {
                    const selected = answers[question.id] === option;

                    return (
                      <button
                        key={index}
                        onClick={() =>
                          handleAnswer(question.id, option)
                        }
                        className={`w-full flex items-center gap-3 p-4 rounded-xl text-left transition-all ${getOptionClass(selected)}`}
                        style={{
                          borderColor: selected
                            ? primaryColor
                            : undefined,
                          backgroundColor:
                            selected && optionStyle === "filled"
                              ? `${primaryColor}18`
                              : undefined,
                        }}
                      >
                        <span
                          className="h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0"
                          style={{
                            borderColor: selected
                              ? primaryColor
                              : "#cbd5e1",
                          }}
                        >
                          {selected && (
                            <span
                              className="h-2.5 w-2.5 rounded-full"
                              style={{
                                backgroundColor: primaryColor,
                              }}
                            />
                          )}
                        </span>

                        <span className="text-sm">
                          {option}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Checkbox */}
              {question.type === "checkbox" && (
                <div className="space-y-3">
                  {question.options.map((option, index) => {
                    const selected = (
                      answers[question.id] || []
                    ).includes(option);

                    return (
                      <button
                        key={index}
                        onClick={() =>
                          handleCheckbox(question.id, option)
                        }
                        className={`w-full flex items-center gap-3 p-4 rounded-xl text-left transition-all ${getOptionClass(selected)}`}
                        style={{
                          borderColor: selected
                            ? primaryColor
                            : undefined,
                          backgroundColor:
                            selected && optionStyle === "filled"
                              ? `${primaryColor}18`
                              : undefined,
                        }}
                      >
                        <span
                          className="h-5 w-5 rounded border-2 flex items-center justify-center shrink-0"
                          style={{
                            borderColor: selected
                              ? primaryColor
                              : "#cbd5e1",
                            backgroundColor: selected
                              ? primaryColor
                              : "transparent",
                            color: "white",
                          }}
                        >
                          {selected && (
                            <CheckCircle2 size={14} />
                          )}
                        </span>

                        <span className="text-sm">
                          {option}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Short Text */}
              {question.type === "text" && (
                <textarea
                  rows="4"
                  value={answers[question.id] || ""}
                  onChange={(e) =>
                    handleAnswer(question.id, e.target.value)
                  }
                  placeholder="Type your answer here..."
                  className="w-full border border-slate-200 rounded-xl p-4 text-sm outline-none focus:ring-2 resize-none"
                  style={{
                    borderColor: undefined,
                    color: textColor,
                  }}
                />
              )}

              {/* Additional Comments */}
              {question.allowComments && (
                <div className="mt-5">
                  <label className="block text-sm font-semibold mb-2">
                    {question.commentsLabel || "Additional comments"}
                  </label>

                  <textarea
                    rows="3"
                    value={comments[question.id] || ""}
                    onChange={(e) =>
                      setComments((previous) => ({
                        ...previous,
                        [question.id]: e.target.value,
                      }))
                    }
                    placeholder="Write your comments..."
                    className="w-full border border-slate-200 rounded-xl p-3 text-sm outline-none resize-none"
                    style={{ color: textColor }}
                  />
                </div>
              )}
            </>
          )}
        </div>

        {/* Navigation Buttons */}
        {!isSubmitted && (
          <div className="px-5 py-6 mt-5 flex items-center gap-3">
            {settings?.allowBack !== false &&
              currentQuestion > 0 && (
                <button
                  onClick={handlePrevious}
                  className="flex-1 flex items-center justify-center gap-2 border border-slate-200 rounded-xl py-3 text-sm font-semibold"
                >
                  <ChevronLeft size={17} />
                  Previous
                </button>
              )}

            <button
              onClick={handleNext}
              className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white"
              style={{ backgroundColor: primaryColor }}
            >
              {currentQuestion === totalQuestions - 1
                ? survey.buttonText || "Submit"
                : survey.nextButtonText || "Next"}

              <ChevronRight size={17} />
            </button>
          </div>
        )}
      </div>
    </PreviewLayout>
  );
}

// Reusable phone preview wrapper
function PreviewLayout({ children }) {
  return (
    <aside className="w-full md:w-[400px] shrink-0 bg-slate-200 p-4 lg:p-6 md:h-screen md:overflow-y-auto">
      <div className="text-sm font-bold text-slate-600 mb-4 flex items-center gap-2">
        <Smartphone size={17} />
        Live Preview
      </div>

      <div className="mx-auto w-full max-w-[340px] min-h-[620px] bg-white rounded-[30px] border-[7px] border-slate-800 shadow-xl overflow-hidden">
        {children}
      </div>

      <p className="text-center text-xs text-slate-500 mt-4">
        Preview updates automatically
      </p>
    </aside>
  );
}
