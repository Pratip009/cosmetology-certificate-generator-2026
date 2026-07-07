"use client";

import { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import CertificateTemplate, { CertificateData } from "@/components/CertificateTemplate";

const emptyData: CertificateData = {
  academyName: "Bright Horizon Institute",
  studentName: "",
  courseName: "",
  completionDate: "",
  location: "New Jersey",
  description: "",
  instructorName: "",
  certificateId: "",
};

function generateCertId() {
  const y = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `RCA-${y}-${rand}`;
}

export default function CertificateGeneratorPage() {
  const [data, setData] = useState<CertificateData>({
    ...emptyData,
    certificateId: generateCertId(),
  });
  const [downloading, setDownloading] = useState<"png" | "pdf" | null>(null);

  // Ref for the on-screen (scaled) preview — used for display only, NEVER for capture.
  const certRef = useRef<HTMLDivElement>(null);

  // Ref for a hidden, unscaled, full-size (1600x1131) copy used ONLY for html2canvas.
  // Keeping this completely outside of any transform:scale() ancestor avoids the
  // getBoundingClientRect() mismatch that causes overlapping/compressed layout.
  const captureRef = useRef<HTMLDivElement>(null);

  const handleChange = (field: keyof CertificateData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const captureCanvas = async () => {
    if (!captureRef.current) return null;

    // Make sure webfonts are fully loaded before html2canvas rasterizes —
    // otherwise text metrics/foil-fill can render incorrectly or blank.
    if (typeof document !== "undefined" && "fonts" in document) {
      await document.fonts.ready;
    }

    return html2canvas(captureRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#FFFDF8",
      // captureRef's node is unscaled 1600x1131, so no extra width/height override needed
    });
  };

  const downloadPNG = async () => {
    setDownloading("png");
    try {
      const canvas = await captureCanvas();
      if (!canvas) return;
      const link = document.createElement("a");
      link.download = `${(data.studentName || "certificate").replace(/\s+/g, "_")}.png`;
      link.href = canvas.toDataURL("image/png", 1.0);
      link.click();
    } finally {
      setDownloading(null);
    }
  };

  const downloadPDF = async () => {
    setDownloading("pdf");
    try {
      const canvas = await captureCanvas();
      if (!canvas) return;
      const imgData = canvas.toDataURL("image/png", 1.0);
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "pt",
        format: [canvas.width / 2, canvas.height / 2],
      });
      pdf.addImage(imgData, "PNG", 0, 0, canvas.width / 2, canvas.height / 2);
      pdf.save(`${(data.studentName || "certificate").replace(/\s+/g, "_")}.pdf`);
    } finally {
      setDownloading(null);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#E4D8B8] bg-white/70 px-4 py-2.5 text-[#2A2015] placeholder:text-[#B0A484] focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 focus:border-[#B8860B] transition";

  return (
    <div className="min-h-screen bg-[#FBF7F0]">
      <div className="max-w-[1500px] mx-auto px-6 py-12 grid grid-cols-1 xl:grid-cols-[380px_1fr] gap-10">
        {/* form panel */}
        <div className="bg-white rounded-2xl border border-[#EDE1C0] shadow-sm p-6 h-fit sticky top-8">
          <h2 className="font-semibold text-xl text-[#2A2015] mb-1">Certificate Details</h2>
          <p className="text-sm text-[#8A7350] mb-6">Fill in the fields to generate the certificate.</p>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-[#5A4A32] mb-1 block">Academy Name</label>
              <input
                className={inputClass}
                value={data.academyName}
                onChange={(e) => handleChange("academyName", e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#5A4A32] mb-1 block">Student Name</label>
              <input
                className={inputClass}
                placeholder="e.g. Ananya Sharma"
                value={data.studentName}
                onChange={(e) => handleChange("studentName", e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#5A4A32] mb-1 block">Course Name</label>
              <input
                className={inputClass}
                placeholder="e.g. Advanced Skincare & Aesthetics"
                value={data.courseName}
                onChange={(e) => handleChange("courseName", e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#5A4A32] mb-1 block">Location</label>
              <input
                className={inputClass}
                placeholder="e.g. California"
                value={data.location}
                onChange={(e) => handleChange("location", e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#5A4A32] mb-1 block">Completion Date</label>
              <input
                type="date"
                className={inputClass}
                onChange={(e) =>
                  handleChange(
                    "completionDate",
                    new Date(e.target.value).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  )
                }
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#5A4A32] mb-1 block">Instructor Name</label>
              <input
                className={inputClass}
                value={data.instructorName}
                onChange={(e) => handleChange("instructorName", e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#5A4A32] mb-1 block">Description Line</label>
              <input
                className={inputClass}
                placeholder="e.g. With dedication and commitment to..."
                value={data.description}
                onChange={(e) => handleChange("description", e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#5A4A32] mb-1 block">Certificate ID</label>
              <div className="flex gap-2">
                <input
                  className={inputClass}
                  value={data.certificateId}
                  onChange={(e) => handleChange("certificateId", e.target.value)}
                />
                <button
                  onClick={() => handleChange("certificateId", generateCertId())}
                  className="px-3 rounded-lg border border-[#E4D8B8] text-sm text-[#7A1F3D] hover:bg-[#FBF3E4] transition shrink-0"
                  type="button"
                >
                  New
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-8">
            <button
              onClick={downloadPNG}
              disabled={downloading !== null}
              className="w-full py-3 rounded-lg bg-[#7A1F3D] text-white font-medium tracking-wide hover:bg-[#5C1730] transition disabled:opacity-60"
            >
              {downloading === "png" ? "Generating..." : "Download as PNG"}
            </button>
            <button
              onClick={downloadPDF}
              disabled={downloading !== null}
              className="w-full py-3 rounded-lg border-2 border-[#B8860B] text-[#B8860B] font-medium tracking-wide hover:bg-[#B8860B] hover:text-white transition disabled:opacity-60"
            >
              {downloading === "pdf" ? "Generating..." : "Download as PDF"}
            </button>
          </div>
        </div>

        {/* preview panel — scaled for display ONLY, never captured */}
        <div className="flex items-start justify-center">
          <div
            className="rounded-xl shadow-2xl overflow-hidden"
            style={{
              width: "100%",
              maxWidth: "1000px",
              aspectRatio: "1600 / 1131",
            }}
          >
            <div
              style={{
                width: "1600px",
                height: "1131px",
                transform: "scale(var(--cert-scale, 0.625))",
                transformOrigin: "top left",
              }}
              className="[--cert-scale:calc(100%/1)] xl:[--cert-scale:0.55] 2xl:[--cert-scale:0.625]"
            >
              <CertificateTemplate ref={certRef} data={data} />
            </div>
          </div>
        </div>
      </div>

      {/*
        Hidden, unscaled, full-resolution copy used ONLY for html2canvas capture.
        Rendered at true 1600x1131 with no transform in its ancestor chain, and
        pushed off-screen (not display:none, since some browsers skip layout/paint
        for display:none nodes, which html2canvas needs).
      */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: "-99999px",
          width: "1600px",
          height: "1131px",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      >
        <CertificateTemplate ref={captureRef} data={data} />
      </div>
    </div>
  );
}