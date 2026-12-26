import { FaDownload, FaExternalLinkAlt } from "react-icons/fa";

const RESUME_URL = "/resume.pdf";

const actionBase =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition";

const Resume = () => (
  <main className="container mx-auto px-6 pb-16 pt-24 sm:pt-28">
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-3xl font-bold text-[#EEF0F6]">Resume</h1>

      {/* Desktop-only links; mobile gets the card below */}
      <div className="hidden gap-4 text-sm font-semibold text-[#8C9CF9] md:flex">
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#B9C3FC]"
        >
          Open full screen
        </a>
        <a href={RESUME_URL} download className="hover:text-[#B9C3FC]">
          Download
        </a>
      </div>
    </div>

    {/* Desktop / tablet: embedded viewer */}
    <iframe
      src={`${RESUME_URL}#view=FitH&toolbar=0&navpanes=0`}
      title="Sonu Thapa Magar resume"
      className="hidden h-[calc(100vh-11rem)] min-h-[600px] w-full rounded-xl border border-white/10 bg-white md:block"
    />

    {/* Mobile: PDF iframes are unreliable, so link out instead */}
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center md:hidden">
      <p className="text-sm leading-7 text-[#A5ABC0]">
        PDF previews don't display well on mobile browsers. Open the resume in
        your PDF viewer or download a copy.
      </p>

      <div className="mt-6 flex flex-col gap-3">
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${actionBase} bg-[#8C9CF9] text-[#0C0E18] hover:bg-[#B9C3FC]`}
        >
          <FaExternalLinkAlt size={13} />
          Open resume
        </a>
        <a
          href={RESUME_URL}
          download
          className={`${actionBase} border border-white/15 bg-white/5 text-[#D9DCE8] hover:border-[#8C9CF9]/40 hover:bg-white/10`}
        >
          <FaDownload size={13} />
          Download PDF
        </a>
      </div>
    </div>
  </main>
);

export default Resume;
