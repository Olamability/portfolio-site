
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FileText,
    FileType,
    Download,
    ArrowLeft,
    ShieldCheck,
    Eye,
    X,
} from "lucide-react";
import { Link } from "react-router-dom";
import mammoth from "mammoth";

const RESUME_FILES = [
    {
        title: "PDF Resume",
        description:
            "Professional resume in PDF format, ready to view and share.",
        filename: "OlumuyiwaResume.pdf",
        href: "/resume/OlumuyiwaResume.pdf",
        type: "PDF",
        icon: FileText,
        color: "text-red-400",
        background: "bg-red-500/10",
    },
    {
        title: "Editable Word Resume",
        description:
            "Editable Microsoft Word version for future updates.",
        filename: "OlumuyiwaResume.docx",
        href: "/resume/OlumuyiwaResume.docx",
        type: "DOCX",
        icon: FileType,
        color: "text-blue-400",
        background: "bg-blue-500/10",
    },
];

type ResumeFile = (typeof RESUME_FILES)[number];

const PersonalResume: React.FC = () => {
    const [selectedFile, setSelectedFile] = useState<ResumeFile | null>(null);
    const [docxHtml, setDocxHtml] = useState("");
    const [loading, setLoading] = useState(false);
    const [previewError, setPreviewError] = useState("");

    // Load the Word document when its preview is requested.
    useEffect(() => {
        if (!selectedFile || selectedFile.type !== "DOCX") return;

        let cancelled = false;

        const loadWordDocument = async () => {
            setLoading(true);
            setDocxHtml("");
            setPreviewError("");

            try {
                const response = await fetch(selectedFile.href);

                if (!response.ok) {
                    throw new Error("Unable to load the Word document.");
                }

                const arrayBuffer = await response.arrayBuffer();

                const result = await mammoth.convertToHtml({
                    arrayBuffer,
                });

                if (!cancelled) {
                    setDocxHtml(result.value);
                }
            } catch {
                if (!cancelled) {
                    setPreviewError(
                        "Unable to preview this document. Please try downloading it."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        loadWordDocument();

        return () => {
            cancelled = true;
        };
    }, [selectedFile]);

    // Close the preview modal with the Escape key.
    useEffect(() => {
        if (!selectedFile) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setSelectedFile(null);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, [selectedFile]);

    const closePreview = () => {
        setSelectedFile(null);
        setDocxHtml("");
        setPreviewError("");
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-[#1f2235] via-[#252841] to-[#1f2235] text-white px-4 py-12 md:px-8">
            <div className="max-w-4xl mx-auto">

                {/* Back Navigation */}
                <Link
                    to="/myresume"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-yellow-400 transition-colors mb-10"
                >
                    <ArrowLeft size={18} />
                    Back to Resume
                </Link>

                {/* Page Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 rounded-xl bg-yellow-400/10">
                            <FileText
                                className="text-yellow-400"
                                size={28}
                            />
                        </div>

                        <span className="text-yellow-400 uppercase tracking-widest text-sm font-semibold">
                            Personal Document Centre
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-bold mb-4">
                        My Resume Downloads
                    </h1>

                    <p className="text-gray-400 leading-relaxed max-w-2xl">
                        Access, preview and download my professional resume
                        in your preferred format. You can review each document
                        before downloading a copy.
                    </p>
                </motion.div>

                {/* Resume File Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                    {RESUME_FILES.map((file, index) => {
                        const Icon = file.icon;

                        return (
                            <motion.div
                                key={file.filename}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.15,
                                }}
                                className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 hover:border-yellow-400/70 hover:shadow-xl hover:shadow-yellow-400/5 transition-all duration-300"
                            >
                                <div className="flex items-start justify-between mb-6">
                                    <div
                                        className={`p-4 rounded-xl ${file.background}`}
                                    >
                                        <Icon
                                            className={file.color}
                                            size={32}
                                        />
                                    </div>

                                    <span className="text-xs font-bold tracking-wider text-gray-400 bg-gray-700/70 px-3 py-2 rounded-lg">
                                        {file.type}
                                    </span>
                                </div>

                                <h2 className="text-xl font-bold mb-2">
                                    {file.title}
                                </h2>

                                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                                    {file.description}
                                </p>

                                <p className="text-xs text-gray-500 break-all mb-6">
                                    {file.filename}
                                </p>

                                {/* Preview and Download Actions */}
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedFile(file)}
                                        className="flex-1 flex items-center justify-center gap-2 border border-yellow-400 text-yellow-400 hover:bg-yellow-400/10 font-semibold py-3 px-4 rounded-xl transition-all duration-300"
                                    >
                                        <Eye size={18} />
                                        Preview
                                    </button>

                                    <a
                                        href={file.href}
                                        download={file.filename}
                                        className="flex-1 flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-4 rounded-xl transition-all duration-300 hover:scale-[1.02]"
                                    >
                                        <Download size={18} />
                                        Download
                                    </a>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Security Information */}
                <div className="mt-10 flex items-start gap-3 bg-gray-800/40 border border-gray-700 rounded-xl p-5">
                    <ShieldCheck
                        className="text-yellow-400 shrink-0 mt-0.5"
                        size={22}
                    />

                    <div>
                        <h3 className="font-semibold mb-1">
                            Personal Document Centre
                        </h3>

                        <p className="text-gray-400 text-sm leading-relaxed">
                            These documents are hosted in the portfolio's
                            public directory. This page does not provide
                            password protection. Anyone with the document
                            URLs may access them.
                        </p>
                    </div>
                </div>
            </div>

            {/* Document Preview Modal */}
            <AnimatePresence>
                {selectedFile && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-3 md:p-8 flex items-center justify-center"
                        onClick={closePreview}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.25 }}
                            role="dialog"
                            aria-modal="true"
                            aria-label={`${selectedFile.title} preview`}
                            className="w-full max-w-5xl h-[90vh] bg-[#252841] border border-gray-700 rounded-2xl overflow-hidden flex flex-col shadow-2xl"
                            onClick={(event) => event.stopPropagation()}
                        >
                            {/* Modal Header */}
                            <div className="flex items-center justify-between gap-3 p-4 border-b border-gray-700">
                                <div className="min-w-0">
                                    <h2 className="font-bold text-white truncate">
                                        {selectedFile.title}
                                    </h2>

                                    <p className="text-xs text-gray-400 truncate">
                                        {selectedFile.filename}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                    <a
                                        href={selectedFile.href}
                                        download={selectedFile.filename}
                                        className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-3 py-2 rounded-lg text-sm font-bold transition-colors"
                                    >
                                        <Download size={16} />

                                        <span className="hidden sm:inline">
                                            Download
                                        </span>
                                    </a>

                                    <button
                                        type="button"
                                        onClick={closePreview}
                                        aria-label="Close preview"
                                        className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>
                            </div>

                            {/* Preview Content */}
                            <div className="flex-1 min-h-0 overflow-auto bg-gray-100">

                                {/* PDF Preview */}
                                {selectedFile.type === "PDF" && (
                                    <iframe
                                        src={`${selectedFile.href}#toolbar=1&navpanes=0&view=FitH`}
                                        title="PDF Resume Preview"
                                        className="w-full h-full border-0 bg-white"
                                        loading="eager"
                                    />
                                )}

                                {/* Word Document Loading */}
                                {selectedFile.type === "DOCX" && loading && (
                                    <div className="h-full flex flex-col items-center justify-center gap-4 text-gray-700">
                                        <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin" />

                                        <p className="text-sm font-medium">
                                            Loading Word document...
                                        </p>
                                    </div>
                                )}

                                {/* Word Document Error */}
                                {selectedFile.type === "DOCX" &&
                                    !loading &&
                                    previewError && (
                                        <div className="min-h-full flex flex-col items-center justify-center p-8 text-center">
                                            <FileType
                                                size={48}
                                                className="text-red-500 mb-4"
                                            />

                                            <p className="text-red-600 font-medium">
                                                {previewError}
                                            </p>
                                        </div>
                                    )}

                                {/* Word Document Preview */}
                                {selectedFile.type === "DOCX" &&
                                    !loading &&
                                    !previewError &&
                                    docxHtml && (
                                        <article
                                            className="
                                                max-w-3xl mx-auto my-6
                                                p-6 md:p-12
                                                bg-white text-gray-900
                                                shadow-xl
                                                leading-relaxed
                                                [&_h1]:text-3xl
                                                [&_h1]:font-bold
                                                [&_h1]:mb-5
                                                [&_h2]:text-xl
                                                [&_h2]:font-bold
                                                [&_h2]:mt-6
                                                [&_h2]:mb-3
                                                [&_h3]:font-bold
                                                [&_h3]:mt-5
                                                [&_h3]:mb-2
                                                [&_p]:mb-3
                                                [&_ul]:list-disc
                                                [&_ul]:pl-6
                                                [&_ol]:list-decimal
                                                [&_ol]:pl-6
                                                [&_li]:mb-1
                                                [&_table]:w-full
                                                [&_table]:border-collapse
                                                [&_td]:border
                                                [&_td]:border-gray-300
                                                [&_td]:p-2
                                                [&_th]:border
                                                [&_th]:border-gray-300
                                                [&_th]:p-2
                                            "
                                            dangerouslySetInnerHTML={{
                                                __html: docxHtml,
                                            }}
                                        />
                                    )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
};

export default PersonalResume;
