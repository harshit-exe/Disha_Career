import ResumeBuilder from "@/components/resume/resume-builder";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto py-8">
        <h1 className="text-4xl font-bold text-white text-center mb-8 animate-fadeIn">
         <span className="text-[#926AE4]"> AI</span>-Powered{" "}
         Resume Builder
        </h1>
        <div className="bg-gradient-to-br from-[#141629] to-[#1e2139] rounded-xl shadow-lg shadow-[#B482FF]/5 border border-[#B482FF]/20 p-6 animate-slideIn backdrop-blur-sm">
          <ResumeBuilder />
        </div>
      </div>
    </main>
  );
}
