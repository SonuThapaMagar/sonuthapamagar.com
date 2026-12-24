const Resume = () => (
  <main className="container mx-auto px-6 pt-28 pb-16">
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-3xl font-bold text-[#EEF0F6]">Resume</h1>
      <div className="flex gap-4 text-sm font-semibold text-[#8C9CF9]">
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          Open full screen
        </a>
        <a href="/resume.pdf" download>
          Download
        </a>
      </div>
    </div>

    <iframe
      src="/resume.pdf"
      title="Sonu Thapa Magar resume"
      className="h-[80vh] w-full rounded-xl border border-white/10 bg-white"
    />
  </main>
);

export default Resume;
