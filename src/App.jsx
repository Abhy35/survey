import { useEffect, useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Editor } from "./components/Editor";
import { Preview } from "./components/Preview";

const defaultSurvey = {
  title: "Customer Feedback",
  description: "We would love to hear your feedback.",
  buttonText: "Submit",
  nextButtonText: "Next",

  questions: [
    {
      id: 1,
      question: "How was your experience?",
      type: "multiple-choice",
      options: ["Excellent", "Good", "Average"],
      required: true,
      allowComments: false,
      commentsLabel: "Additional comments",
    },
  ],

  thankYou: {
    enabled: true,
    title: "Thank You!",
    description: "Your response has been submitted successfully.",
    buttonText: "Start Again",
  },

  settings: {
    showProgress: true,
    allowBack: true,
    closeButton: false,
    showClock: true,
  },

  styling: {
    primaryColor: "#0d9488",
    backgroundColor: "#ffffff",
    textColor: "#1e293b",
    optionStyle: "bordered",
    fontSize: "medium",
  },
};

const STORAGE_KEY = "survey-builder-data-v1";

function loadSurvey() {
  try {
    const savedSurvey = localStorage.getItem(STORAGE_KEY);

    if (savedSurvey) {
      const parsedSurvey = JSON.parse(savedSurvey);

      return {
        ...defaultSurvey,
        ...parsedSurvey,

        questions: Array.isArray(parsedSurvey.questions)
          ? parsedSurvey.questions.map((question) => ({
              required: true,
              allowComments: false,
              commentsLabel: "Additional comments",
              ...question,
            }))
          : defaultSurvey.questions,

        thankYou: {
          ...defaultSurvey.thankYou,
          ...parsedSurvey.thankYou,
        },

        settings: {
          ...defaultSurvey.settings,
          ...parsedSurvey.settings,
        },

        styling: {
          ...defaultSurvey.styling,
          ...parsedSurvey.styling,
        },
      };
    }
  } catch (error) {
    console.error("Unable to load saved survey:", error);
  }

  return defaultSurvey;
}

function App() {
  const [survey, setSurvey] = useState(loadSurvey);
  const [activePanel, setActivePanel] = useState("content");

  // Save survey whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(survey));
    } catch (error) {
      console.error("Unable to save survey:", error);
    }
  }, [survey]);

  // Update survey title, description, button text, etc.
  const updateSurvey = (field, value) => {
    setSurvey((previousSurvey) => ({
      ...previousSurvey,
      [field]: value,
    }));
  };

  // Add a new question
  const addQuestion = () => {
    const newQuestion = {
      id: Date.now(),
      question: "New Question",
      type: "multiple-choice",
      options: ["Option 1", "Option 2"],
      required: true,
      allowComments: false,
      commentsLabel: "Additional comments",
    };

    setSurvey((previousSurvey) => ({
      ...previousSurvey,
      questions: [...previousSurvey.questions, newQuestion],
    }));
  };

  // Update any property of a question
  const updateQuestion = (questionId, updates) => {
    setSurvey((previousSurvey) => ({
      ...previousSurvey,
      questions: previousSurvey.questions.map((question) =>
        question.id === questionId
          ? { ...question, ...updates }
          : question
      ),
    }));
  };

  // Change question type
  const updateQuestionType = (questionId, newType) => {
    updateQuestion(questionId, { type: newType });
  };

  // Delete a question
  const deleteQuestion = (questionId) => {
    setSurvey((previousSurvey) => ({
      ...previousSurvey,
      questions: previousSurvey.questions.filter(
        (question) => question.id !== questionId
      ),
    }));
  };

  // Update an option
  const updateOption = (questionId, optionIndex, newValue) => {
    setSurvey((previousSurvey) => ({
      ...previousSurvey,
      questions: previousSurvey.questions.map((question) =>
        question.id === questionId
          ? {
              ...question,
              options: question.options.map((option, index) =>
                index === optionIndex ? newValue : option
              ),
            }
          : question
      ),
    }));
  };

  // Add an option
  const addOption = (questionId) => {
    setSurvey((previousSurvey) => ({
      ...previousSurvey,
      questions: previousSurvey.questions.map((question) =>
        question.id === questionId
          ? {
              ...question,
              options: [
                ...question.options,
                `Option ${question.options.length + 1}`,
              ],
            }
          : question
      ),
    }));
  };

  // Delete an option
  const deleteOption = (questionId, optionIndex) => {
    setSurvey((previousSurvey) => ({
      ...previousSurvey,
      questions: previousSurvey.questions.map((question) =>
        question.id === questionId
          ? {
              ...question,
              options: question.options.filter(
                (_, index) => index !== optionIndex
              ),
            }
          : question
      ),
    }));
  };

  // Update Thank You page settings
  const updateThankYou = (field, value) => {
    setSurvey((previousSurvey) => ({
      ...previousSurvey,
      thankYou: {
        ...previousSurvey.thankYou,
        [field]: value,
      },
    }));
  };

  // Update general settings
  const updateSettings = (field, value) => {
    setSurvey((previousSurvey) => ({
      ...previousSurvey,
      settings: {
        ...previousSurvey.settings,
        [field]: value,
      },
    }));
  };

  // Update appearance and styling
  const updateStyling = (field, value) => {
    setSurvey((previousSurvey) => ({
      ...previousSurvey,
      styling: {
        ...previousSurvey.styling,
        [field]: value,
      },
    }));
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-100">

      <Sidebar
        activePanel={activePanel}
        setActivePanel={setActivePanel}
      />

      <Editor
        survey={survey}
        activePanel={activePanel}
        updateSurvey={updateSurvey}
        addQuestion={addQuestion}
        updateQuestion={updateQuestion}
        updateQuestionType={updateQuestionType}
        deleteQuestion={deleteQuestion}
        updateOption={updateOption}
        addOption={addOption}
        deleteOption={deleteOption}
        updateThankYou={updateThankYou}
        updateSettings={updateSettings}
        updateStyling={updateStyling}
      />

      <Preview
        survey={survey}
      />

    </div>
  );
}

export default App;