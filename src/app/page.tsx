import { Tabs } from "@/components/ui/tabs";
import { ResumePersonalizer } from "@/components/ResumePersonalizer";

export default function Home() {
  const tabs = [
    {
      id: "personalize",
      label: "Resume Personalizer",
      content: <ResumePersonalizer />,
    },
    {
      id: "cover-letter",
      label: "Cover Letter Generator",
      content: (
        <div className="flex items-center justify-center h-48 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
          Coming Soon
        </div>
      ),
    },
    {
      id: "interview",
      label: "Interview Prep",
      content: (
        <div className="flex items-center justify-center h-48 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
          Coming Soon
        </div>
      ),
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      <header className="border-b border-gray-100 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl leading-none">J</span>
              </div>
              <span className="font-semibold text-xl tracking-tight text-gray-900">
                JobAssist AI
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl mb-4">
            Land your dream job with AI.
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Tailor your resume, generate cover letters, and prep for interviews in seconds.
          </p>
        </div>

        <Tabs tabs={tabs} />
      </div>
    </main>
  );
}
