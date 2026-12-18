
import {
  FileText,
  Palette,
  Settings,
  ClipboardList,
  ChevronRight,
} from "lucide-react";

const menuItems = [
  {
    id: "content",
    label: "Content",
    description: "Edit questions and text",
    icon: FileText,
  },
  {
    id: "styling",
    label: "Styling",
    description: "Customize appearance",
    icon: Palette,
  },
  {
    id: "settings",
    label: "Settings",
    description: "Configure your survey",
    icon: Settings,
  },
];

export function Sidebar({ activePanel, setActivePanel }) {
  return (
    <aside className="w-full md:w-64 md:min-h-screen bg-slate-950 text-white flex flex-col shrink-0">

      {/* Logo */}
      <div className="px-6 py-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-teal-500 flex items-center justify-center">
            <ClipboardList size={23} />
          </div>

          <div>
            <h1 className="text-lg font-bold">SurveyCraft</h1>
            <p className="text-xs text-slate-400">
              Survey Builder
            </p>
          </div>
        </div>
      </div>

      {/* Survey information */}
      <div className="px-5 py-6">
        <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-3">
          Workspace
        </p>

        <div className="bg-slate-900 rounded-xl p-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center">
              <ClipboardList size={19} />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-medium truncate">
                My Survey
              </p>
              <p className="text-xs text-slate-400">
                Editing survey
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="px-4 flex-1">
        <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-3 px-2">
          Builder
        </p>

        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePanel === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActivePanel(item.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all ${
                  isActive
                    ? "bg-teal-500 text-white shadow-lg shadow-teal-950/30"
                    : "text-slate-400 hover:bg-slate-900 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} />

                  <div>
                    <p className="text-sm font-semibold">
                      {item.label}
                    </p>

                    <p
                      className={`text-xs mt-0.5 ${
                        isActive
                          ? "text-teal-100"
                          : "text-slate-500"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>

                {isActive && <ChevronRight size={18} />}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-5 border-t border-slate-800">
        <p className="text-xs text-slate-500">
          SurveyCraft
        </p>
        <p className="text-xs text-slate-600 mt-1">
          Build better surveys.
        </p>
      </div>

    </aside>
  );
}
