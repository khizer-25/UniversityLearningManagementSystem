import {useState, useEffect} from "react";
import { DashboardLayout } from "../../layouts/DashboardLayout";
import constants, { buildPresenceChecklist, METRIC_CONFIG } from "../../utils/constants";
import { GlassCard } from "../../components/GlassCard";
import { Button } from "../../components/ui/button";

import pdfToText from "react-pdftotext";

function ResumeAnalyzer() {
const [aiReady, setAiReady] = useState(false);
const [isLoading,setIsLoading] = useState(false);
const [uploadedFile, setUploadedFile] = useState(null);
const [analysis, setAnalysis] = useState(null);
const [resumeText, setResumeText] = useState("");
const [presenceChecklist, setPresenceChecklist] = useState([]);


useEffect(() => {
  const interval = setInterval(() => {
    if (window.puter?.ai?.chat) {
       setAiReady(true);
       clearInterval(interval);
    }
  },300);
  return () => clearInterval(interval);
}, []);
  
const extractPDFText = async (file) => {
  try {
    const text = await pdfToText(file);
    return text.replace(/\s+/g, " ").trim();
  } catch (error) {
    throw new Error("Failed to extract PDF text");
  }
};

const parseJSONResponse = (reply) => {
  try{

    const match = reply.match(/\{[\s\S]*\}/);
    const parsed = match ? JSON.parse(match[0]) : {};
    if (!parsed.overallScore && !parsed.error) {
      throw new Error("Invalid AI Response");
    }
    return parsed;
  } catch (err) {
    throw new Error(`Failed to parse AI response : ${err.message}`);
  }
};

const analyzeResume = async(text) => {
  const prompt = constants.ANALYZE_RESUME_PROMPT.replace(
    "{{DOCUMENT_TEXT}}",
    text
  );
  const response = await window.puter.ai.chat(
    [
      {
        role: "system", content: "You are an expert resume reviewer..."
      },
      {role: "user",content: prompt },
    ],
    {
      model: "gpt-4o",
    }
  );
  const result = parseJSONResponse(
    typeof response === "string" ? response : response.message?.content || ""
  );
  if (result.error) throw new Error(result.error);
  return result;
};


const handleFileUpload = async (e) => {
  const file = e.target.files[0];
  if(!file || file.type !== "application/pdf") {
    return alert("Please upload a PDF file only.");
  }

  setUploadedFile(file);
  setIsLoading(true);
  setAnalysis(null);
  setResumeText("");
  setPresenceChecklist([]);

  try{
     const text = await extractPDFText(file);
     setResumeText(text);
     setPresenceChecklist(buildPresenceChecklist(text));
     setAnalysis(await analyzeResume(text));
  } catch (err) {
    alert(`Error: ${err.message}`);
    setResumeText("");
  } finally {
    setIsLoading(false);
  }
};

const reset = () => {
  setUploadedFile(null);
  setAnalysis(null);
  setResumeText("");
  setPresenceChecklist([]);
  
};

  return (
    
     <DashboardLayout
    role="student"
    userName="John Smith"
    userEmail="john.smith@student.com"
    pageTitle="Resume Analyzer"
    pageSubtitle="AI-powered ATS resume analysis"
  >
    <div className="p-6">
        <div className="text-center mb-6">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold 
bg-gradient-to-r from-cyan-500 to-blue-600 
bg-clip-text text-transparent">
            AI Resume Analyzer
          </h1>
          <p className="text-gray-600 dark:text-slate-300">Upload your PDF resume and get instant AI feedback</p>
        </div>
        {!uploadedFile && (
        <div className="flex items-center justify-center min-h-[60vh]">

  
  <div className="bg-white dark:bg-slate-900 
shadow-lg rounded-2xl p-6 sm:p-8 w-full max-w-xl">

    {/* INNER DOTTED BOX */}
    <div className="text-center border-2 border-dashed border-gray-300 
    dark:border-slate-600 rounded-2xl p-10
    transition-all duration-300 cursor-pointer
    hover:border-blue-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.35)] hover:scale-105">

              <div className="text-5xl mb-4 text-blue-500">📄</div>
              <h3 className="text-xl sm:text-2xl 
              text-gray-600 dark:text-slate-300 mb-4">Upload Your Resume</h3>
              <p className="text-gray-600 dark:text-slate-300 mb-4 sm:mb-6 text-sm sm:text-base">PDF files only. Get instant analysis</p>
            <input type="file"
            accept=".pdf"
            onChange={handleFileUpload}
            disabled={!aiReady}
            className="hidden"
            id="file-upload"
            />
            <label
  htmlFor="file-upload"
  className={`inline-block mt-4 px-6 py-3 rounded-lg 
bg-gradient-to-r from-blue-500 to-cyan-500 
text-white font-semibold shadow-md 
hover:shadow-lg hover:scale-105 transition-all duration-300
${!aiReady ? "opacity-50 cursor-not-allowed" : ""}`}
>
  Choose PDF File
</label>
              </div>
          </div></div>
        )
        }

        {isLoading && (
          <div className="p-6 sm:p-8 max-w-md mx-auto">
            <div className="text-center">
              <div className="loading-spinner"></div>
              <h3 className="text-lg sm:text-xl
              text-gray-800 dark:text-slate-200
 mb-2">Analyzing Your Resume</h3>
              <p className="text-gray-500 dark:text-slate-400 text-sm 
              sm:text-base">Please wait while AI reviews your resume...</p>
              </div>
              </div>
        )}

        {analysis && uploadedFile && (
          <div className="space-y-6 p-4 sm:px-8
          lg:px-16">
            <div className="file-info-card">

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="icon-container-xl
                bg-gradient-to-br from-blue-500/20
                to-cyan-500/20 border-blue-500/30">
                  <span className="text-3xl">📄</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-green-600 dark:text-green-400 mb-1">Analysis Complete</h3>
                    <p className="text-gray-700 dark:text-slate-300 text-sm
                    break-all">{uploadedFile.name}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={reset}
                className="btn-secondary">🔄New Analysis</button>
              </div>
            </div>  
          </div>

          <div className="section-container">
            <div className="text-center mb-6">
              <div className="flex items-center 
              justify-center gap-2 mb-3">
                <span className="text-2xl">🏆</span>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white ">Overall Score</h2>
          </div>
          <div className="relative">
            <p className="text-6xl sm:text-8xl font-extrabold text-cyan-500 drop-show-lg">{analysis.overallScore || "65"}</p>
          </div>
          <div className={`inline-flex items-center gap-2 mt-3 px-4 py-2
           rounded-full ${
            parseInt(analysis.overallScore) >= 80
              ? "score-status-excellent"
              :parseInt(analysis.overallScore)
              >=60
              ? "score-status-good"
              : "score-status-improvement"
           }`}
           >
            <span className="text-lg">
              {parseInt(analysis.overallScore) >= 80
              ? "🌟"
               :parseInt(analysis.overallScore)
               >= 60
               ? "⭐"
               : "📈"}
            </span>
            <span className="font-semibold text-xl">
             { parseInt(analysis.overallScore) >= 80 ? "Excellent"
: parseInt(analysis.overallScore) >= 60 ? "Good"
: "Needs Improvement"}
            </span>
           </div>
          </div>

          <div className="progress-bar">
            <div className={`h-full rounded-full
            transition-all duration-1000 ease-out
            shadow-sm ${
              parseInt(analysis.overallScore) >=80
              ? "progress-excellent"
              :parseInt(analysis.overallScore) >=60
              ? "progress-good"
              : "progress-improvement"
            }`}
            style={{
              width: `${parseInt(analysis.overallScore)}%`,
            }}
          ></div>
          </div>
          <p className="text-gray-700 dark:text-slate-400 text-sm mt-3
          text-center font-medium">
            Score based on content quality, formatting, and keyword usage
          </p>
          </div>
             <div className="grid sm:grid-cols-2 gap-4">

  {/* LEFT CARD */}
  <div className="section-container feature-card-green">
    <div className="flex items-center gap-3 mb-4">
      <div className="icon-container-lg bg-green-500/20">
        <span className="text-green-600 text-xl">✔</span>
      </div>
      <h4 className="text-green-700 dark:text-green-300 font-bold tracking-wide">
        TOP STRENGTHS
      </h4>
    </div>

    <div className="space-y-3">
      {(analysis.strengths || []).slice(0, 4).map((strength, index) => (
        <div key={index} className="flex items-start gap-2">
          <span className="text-green-500 mt-1">•</span>
          <span className="text-gray-800 dark:text-slate-200 text-md leading-relaxed">
            {strength}
          </span>
        </div>
      ))}
    </div>
  </div>

  {/* RIGHT CARD */}
  <div className="section-container feature-card-orange">
    <div className="flex items-center gap-3 mb-4">
      <div className="icon-container-lg bg-orange-500/20">
        <span className="text-orange-500 text-xl">⚡</span>
      </div>
      <h4 className="text-orange-600 dark:text-orange-300 font-bold tracking-wide">
        MAIN IMPROVEMENTS
      </h4>
    </div>

    <div className="space-y-3">
      {(analysis.improvements || []).slice(0, 4).map((item, index) => (
        <div key={index} className="flex items-start gap-2">
          <span className="text-orange-500 mt-1">•</span>
          <span className="text-gray-800 dark:text-slate-200 text-md leading-relaxed">
            {item}
          </span>
        </div>
      ))}
    </div>
  </div>
            </div><div className="section-container">
  <div className="flex items-center gap-3 mb-4">
    <div className="icon-container bg-purple-500/20">
      <span className="text-purple-300 text-lg">📋</span>
    </div>
    <h4 className="text-xl font-bold text-gray-900 dark:text-white">
      Executive Summary
    </h4>
  </div>

  <p className="text-gray-800 dark:text-slate-200 text-sm sm:text-base leading-relaxed">
    {analysis.summary}
  </p>
</div>


            <div className="section-container">
  <div className="flex items-center gap-3 mb-6">
    <div className="icon-container bg-cyan-500/20">
      <span className="text-cyan-300 text-lg">📊</span>
    </div>
    <h4 className="text-xl font-bold text-gray-900 dark:text-white">
      Performance Metrics
    </h4>
  </div>

  <div className="space-y-4">
    {METRIC_CONFIG.map((cfg, i) => {
      const value =
        analysis.performanceMetrics?.[cfg.key] ?? cfg.defaultValue;

      return (
        <div key={i}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span>{cfg.icon}</span>
              <p className="text-gray-800 dark:text-slate-200">
                {cfg.label}
              </p>
            </div>
            <span className="font-bold">{value}/100</span>
          </div>

          <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
            <div
              className={`h-2 rounded-full bg-gradient-to-r ${cfg.colorClass}`}
              style={{ width: `${value}%` }}
            ></div>
          </div>
        </div>
      );
    })}
  </div>
</div>

          <div className="section-container">
  <div className="flex items-center gap-3 mb-6">
    <div className="icon-container bg-purple-500/20">
      <span className="text-purple-300 text-lg">🔎</span>
    </div>
    <h2 className="text-xl font-bold text-purple-500 dark:text-purple-300">
      Resume Insights
    </h2>
  </div>

  <div className="grid sm:grid-cols-2 gap-4">
    
    {/* ACTION ITEMS */}
    <div className="bg-cyan-500/10 p-4 rounded-lg">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-cyan-400">🎯</span>
        <h3 className="text-cyan-600 dark:text-cyan-300 font-semibold">
          Action Items
        </h3>
      </div>

      <div className="space-y-2 text-sm">
        {(analysis.actionItems || [
                  "Optimize keyword placement for better ATS scoring",
                  "Enhance content with quantifiable achievements",
                  "Consider industry-specific terminology",
                ]).map((item, index) => (
          <div key={index} className="flex gap-2">
            <span className="text-cyan-400">•</span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>

    {/* PRO TIPS */}
    <div className="bg-emerald-500/10 p-4 rounded-lg">
      <div className="flex items-center gap-2 mb-3">
        <span>💡</span>
        <h3 className="text-emerald-600 dark:text-emerald-300 font-semibold">
          Pro Tips
        </h3>
      </div>

      <div className="space-y-2 text-sm">
        {(analysis.proTips ||  [
                      "Use action verbs to start bullet points",
                      "keep descriptions concise and impactful",
                      "Tailor keywords to specific job descriptions",
                    ]).map((tip, index) => (
          <div key={index} className="flex gap-2">
            <span className="text-emerald-400">•</span>
            <span>{tip}</span>
          </div>
        ))}
      </div>
    </div>

  </div>
</div>

         <div className="section-container">
  <div className="flex items-center gap-3 mb-6">
    <div className="icon-container bg-violet-500/20">
      <span className="text-lg">🤖</span>
    </div>
    <h2 className="text-violet-700 dark:text-violet-300 font-bold text-xl">
      ATS Optimization
    </h2>
  </div>

  <p className="text-gray-800 dark:text-slate-200 mb-4">
    <strong>Applicant Tracking System (ATS)</strong> is used by most
    companies to filter resumes. If your resume is not optimized,
    recruiters may never see it.
  </p>

  <div className="space-y-2">
    {presenceChecklist.map((item, i) => (
      <div key={i} className="flex gap-2">
        <span className={item.present ? "text-green-500" : "text-red-500"}>
          {item.present ? "✅" : "❌"}
        </span>
        <span>{item.label}</span>
      </div>
    ))}
  </div>
</div>
                   
                   <div className="section-container">
  <div className="flex items-center gap-3 mb-6">
    <div className="icon-container bg-blue-500/20">
      <span className="text-lg">🗝️</span>
    </div>
    <h2 className="text-blue-500 font-bold text-xl">
      Recommended Keywords
    </h2>
  </div>

  <div className="flex flex-wrap gap-2 mb-4">
    {analysis.keywords.map((k, i) => (
      <span
        key={i}
        className="px-3 py-1 bg-blue-500/10 text-blue-600 rounded-full text-sm"
      >
        {k}
      </span>
    ))}
  </div>

  <p className="text-gray-700 dark:text-slate-300 text-sm">
    💡 Add these keywords naturally to improve ATS ranking.
  </p>
</div>
                   
                    </div>
           

        )}
      </div>
    
   </DashboardLayout>

  );
}

export default ResumeAnalyzer;
