import {
  Plus,
  Trash2,
  Type,
  CircleDot,
  CheckSquare,
  AlignLeft,
  Palette,
  Settings,
  MessageSquare,
  ChevronDown,} from "lucide-react";

export function Editor({
  survey,
  activePanel,
  updateSurvey,
  addQuestion,
  updateQuestion,
  updateQuestionType,
  deleteQuestion,
  updateOption,
  addOption,
  deleteOption,
  updateThankYou,
  updateSettings,
  updateStyling,
}) {
  const inputClass =
    "w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100";

  const labelClass =
    "block text-sm font-semibold text-slate-700 mb-2";

  const sectionClass =
    "bg-white border border-slate-200 rounded-xl p-5 mb-5";

  const questionTypes = [
    {
      value: "multiple-choice",
      label: "Multiple Choice",
      icon: CircleDot,
    },
    {
      value: "checkbox",
      label: "Checkboxes",
      icon: CheckSquare,
    },
    {
      value: "text",
      label: "Short Text",
      icon: AlignLeft,
    },
  ];

  // CONTENT PANEL
  const renderContent = () => (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Content Editor
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Create and manage your survey questions.
        </p>
      </div>

      {/* Survey Details */}
      <div className={sectionClass}>
        <h2 className="font-bold text-slate-800 mb-5">
          Survey Details
        </h2>

        <div className="mb-4">
          <label className={labelClass}>
            Survey Title
          </label>

          <input
            className={inputClass}
            value={survey.title}
            onChange={(e) =>
              updateSurvey("title", e.target.value)
            }
            placeholder="Enter survey title"
          />
        </div>

        <div className="mb-4">
          <label className={labelClass}>
            Description
          </label>

          <textarea
            className={inputClass}
            rows="3"
            value={survey.description}
            onChange={(e) =>
              updateSurvey("description", e.target.value)
            }
            placeholder="Enter survey description"
          />
        </div>

        <div>
          <label className={labelClass}>
            Submit Button Text
          </label>

          <input
            className={inputClass}
            value={survey.buttonText}
            onChange={(e) =>
              updateSurvey("buttonText", e.target.value)
            }
          />
        </div>
      </div>

      {/* Questions */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Questions
          </h2>
          <p className="text-sm text-slate-500">
            {survey.questions.length} questions added
          </p>
        </div>

        <button
          onClick={addQuestion}
          className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold"
        >
          <Plus size={17} />
          Add Question
        </button>
      </div>

      {survey.questions.map((question, index) => {
        const selectedType = questionTypes.find(
          (type) => type.value === question.type
        );

        const QuestionIcon = selectedType?.icon || Type;

        return (
          <div
            key={question.id}
            className={sectionClass}
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <span className="h-8 w-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </span>

                <h3 className="font-bold text-slate-800">
                  Question {index + 1}
                </h3>
              </div>

              <button
                onClick={() => deleteQuestion(question.id)}
                className="text-slate-400 hover:text-red-500 p-2"
                title="Delete question"
              >
                <Trash2 size={18} />
              </button>
            </div>

            {/* Question text */}
            <div className="mb-4">
              <label className={labelClass}>
                Question
              </label>

              <input
                className={inputClass}
                value={question.question}
                onChange={(e) =>
                  updateQuestion(question.id, {
                    question: e.target.value,
                  })
                }
                placeholder="Enter your question"
              />
            </div>

            {/* Question type */}
            <div className="mb-5">
              <label className={labelClass}>
                Question Type
              </label>

              <div className="relative">
                <select
                  className={`${inputClass} appearance-none pr-10`}
                  value={question.type}
                  onChange={(e) =>
                    updateQuestionType(
                      question.id,
                      e.target.value
                    )
                  }
                >
                  {questionTypes.map((type) => (
                    <option
                      key={type.value}
                      value={type.value}
                    >
                      {type.label}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={17}
                  className="absolute right-3 top-3 text-slate-400 pointer-events-none"
                />
              </div>

              <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
                <QuestionIcon size={14} />
                {selectedType?.label || "Question"}
              </p>
            </div>

            {/* Options */}
            {question.type !== "text" && (
              <div className="mb-5">
                <label className={labelClass}>
                  Answer Options
                </label>

                <div className="space-y-2">
                  {question.options.map((option, optionIndex) => (
                    <div
                      key={optionIndex}
                      className="flex items-center gap-2"
                    >
                      <span className="text-slate-400">
                        {question.type === "checkbox" ? (
                          <CheckSquare size={17} />
                        ) : (
                          <CircleDot size={17} />
                        )}
                      </span>

                      <input
                        className={inputClass}
                        value={option}
                        onChange={(e) =>
                          updateOption(
                            question.id,
                            optionIndex,
                            e.target.value
                          )
                        }
                        placeholder={`Option ${optionIndex + 1}`}
                      />

                      <button
                        onClick={() =>
                          deleteOption(
                            question.id,
                            optionIndex
                          )
                        }
                        disabled={question.options.length <= 2}
                        className="p-2 text-slate-400 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed"
                        title="Delete option"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => addOption(question.id)}
                  className="mt-3 flex items-center gap-2 text-sm font-semibold text-teal-600 hover:text-teal-700"
                >
                  <Plus size={16} />
                  Add Option
                </button>

                <p className="text-xs text-slate-400 mt-2">
                  Keep at least two options for each choice question.
                </p>
              </div>
            )}

            {/* Required */}
            <div className="border-t border-slate-100 pt-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={question.required ?? true}
                  onChange={(e) =>
                    updateQuestion(question.id, {
                      required: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-teal-600"
                />

                <div>
                  <p className="text-sm font-medium text-slate-700">
                    Required question
                  </p>
                  <p className="text-xs text-slate-400">
                    Respondents must answer this question.
                  </p>
                </div>
              </label>
            </div>

            {/* Comments */}
            <div className="border-t border-slate-100 pt-4 mt-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={question.allowComments ?? false}
                  onChange={(e) =>
                    updateQuestion(question.id, {
                      allowComments: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-teal-600"
                />

                <div>
                  <p className="text-sm font-medium text-slate-700">
                    Allow additional comments
                  </p>
                  <p className="text-xs text-slate-400">
                    Add an optional text field below this question.
                  </p>
                </div>
              </label>

              {question.allowComments && (
                <div className="mt-3">
                  <label className={labelClass}>
                    Comments Field Label
                  </label>

                  <input
                    className={inputClass}
                    value={question.commentsLabel || ""}
                    onChange={(e) =>
                      updateQuestion(question.id, {
                        commentsLabel: e.target.value,
                      })
                    }
                    placeholder="Additional comments"
                  />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </>
  );

  // STYLING PANEL
  const renderStyling = () => (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Styling
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Customize how your survey looks.
        </p>
      </div>

      <div className={sectionClass}>
        <h2 className="font-bold text-slate-800 mb-5">
          Colors
        </h2>

        {[
          {
            label: "Primary Color",
            field: "primaryColor",
          },
          {
            label: "Background Color",
            field: "backgroundColor",
          },
          {
            label: "Text Color",
            field: "textColor",
          },
        ].map((color) => (
          <div
            key={color.field}
            className="flex items-center justify-between mb-5 last:mb-0"
          >
            <label className="text-sm font-medium text-slate-700">
              {color.label}
            </label>

            <div className="flex items-center gap-3">
              <input
                type="color"
                value={survey.styling[color.field]}
                onChange={(e) =>
                  updateStyling(color.field, e.target.value)
                }
                className="w-10 h-10 rounded-lg cursor-pointer border-0"
              />

              <span className="text-xs text-slate-500 uppercase">
                {survey.styling[color.field]}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className={sectionClass}>
        <h2 className="font-bold text-slate-800 mb-4">
          Option Appearance
        </h2>

        <label className={labelClass}>
          Option Style
        </label>

        <select
          className={inputClass}
          value={survey.styling.optionStyle}
          onChange={(e) =>
            updateStyling("optionStyle", e.target.value)
          }
        >
          <option value="bordered">Bordered</option>
          <option value="filled">Filled</option>
          <option value="minimal">Minimal</option>
        </select>
      </div>

      <div className={sectionClass}>
        <h2 className="font-bold text-slate-800 mb-4">
          Typography
        </h2>

        <label className={labelClass}>
          Font Size
        </label>

        <select
          className={inputClass}
          value={survey.styling.fontSize}
          onChange={(e) =>
            updateStyling("fontSize", e.target.value)
          }
        >
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="large">Large</option>
        </select>
      </div>
    </>
  );

  // SETTINGS PANEL
  const renderSettings = () => (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Survey Settings
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Configure how your survey behaves.
        </p>
      </div>

      <div className={sectionClass}>
        <h2 className="font-bold text-slate-800 mb-5">
          Navigation Settings
        </h2>

        {[
          {
            field: "showProgress",
            title: "Show Progress Bar",
            description: "Display survey completion progress.",
          },
          {
            field: "allowBack",
            title: "Allow Previous Button",
            description: "Let respondents revisit earlier questions.",
          },
          {
            field: "closeButton",
            title: "Show Close Button",
            description: "Display a close button in the survey.",
          },
          {
            field: "showClock",
            title: "Show Clock",
            description: "Display the current time in the preview.",
          },
        ].map((setting) => (
          <label
            key={setting.field}
            className="flex items-center justify-between gap-4 py-4 border-b border-slate-100 last:border-0 cursor-pointer"
          >
            <div>
              <p className="text-sm font-semibold text-slate-700">
                {setting.title}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {setting.description}
              </p>
            </div>

            <input
              type="checkbox"
              checked={survey.settings[setting.field]}
              onChange={(e) =>
                updateSettings(
                  setting.field,
                  e.target.checked
                )
              }
              className="h-4 w-4 accent-teal-600 shrink-0"
            />
          </label>
        ))}
      </div>

      <div className={sectionClass}>
        <h2 className="font-bold text-slate-800 mb-5">
          Thank You Page
        </h2>

        <label className="flex items-center justify-between gap-4 mb-5 cursor-pointer">
          <div>
            <p className="text-sm font-semibold text-slate-700">
              Enable Thank You Page
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Show a confirmation after submission.
            </p>
          </div>

          <input
            type="checkbox"
            checked={survey.thankYou.enabled}
            onChange={(e) =>
              updateThankYou("enabled", e.target.checked)
            }
            className="h-4 w-4 accent-teal-600"
          />
        </label>

        {survey.thankYou.enabled && (
          <>
            <div className="mb-4">
              <label className={labelClass}>
                Thank You Title
              </label>

              <input
                className={inputClass}
                value={survey.thankYou.title}
                onChange={(e) =>
                  updateThankYou("title", e.target.value)
                }
              />
            </div>

            <div className="mb-4">
              <label className={labelClass}>
                Thank You Description
              </label>

              <textarea
                className={inputClass}
                rows="3"
                value={survey.thankYou.description}
                onChange={(e) =>
                  updateThankYou("description", e.target.value)
                }
              />
            </div>

            <div>
              <label className={labelClass}>
                Restart Button Text
              </label>

              <input
                className={inputClass}
                value={survey.thankYou.buttonText}
                onChange={(e) =>
                  updateThankYou("buttonText", e.target.value)
                }
              />
            </div>
          </>
        )}
      </div>
    </>
  );

  return (
    <main className="flex-1 min-w-0 bg-slate-50 p-4 sm:p-6 lg:p-8 overflow-y-auto md:h-screen">

      <div className="max-w-3xl mx-auto">

        {activePanel === "content" && renderContent()}

        {activePanel === "styling" && renderStyling()}

        {activePanel === "settings" && renderSettings()}

      </div>
    </main>
  );
}
