import { 
  Download, 
  FileCode, 
  Database, 
  FileJson, 
  Settings, 
  Sparkles, 
  ArrowLeft,
  BookOpen,
  FolderLock
} from "lucide-react";

interface DownloadsProps {
  user: { role: string; employee_id: string; name: string; nameAr: string };
}

export default function Downloads({ user }: DownloadsProps) {
  const systemFiles = [
    {
      name: "db.json",
      label: "قاعدة بيانات النظام (db.json)",
      description: "تحتوي على بيانات الموظفين بالكامل، الروابط، كشوفات رواتب المسيرات، الغيابات وجميع سجلات النظام.",
      icon: Database,
      badge: "البيانات النشطة Database",
      type: "JSON",
      size: "12 KB"
    },
    {
      name: "server.ts",
      label: "كود خادم النظام الخلفي (server.ts)",
      description: "يكفل تشغيل خادم الـ Express API ومعالجة طلبات الحضور، تبريرات الغيابات، الرواتب والذكاء الاصطناعي.",
      icon: FileCode,
      badge: "الباك إند Backend API",
      type: "TypeScript",
      size: "14 KB"
    },
    {
      name: "src/App.tsx",
      label: "كود واجهات المستخدم الرئيسية (App.tsx)",
      description: "الكود الرئيسي والمتحكم في توزيع الجلسات، التبديل بين الأقسام، وحالة تسجيل الدخول والصفحات.",
      icon: FileCode,
      badge: "الفرونت إند App View logic",
      type: "TSX (React)",
      size: "5 KB"
    },
    {
      name: "package.json",
      label: "ملف تكوين الحزم وحزم الدعم (package.json)",
      description: "يحتوي على كافة الحزم التابعة للتشغيل مثل React 19، Express 4، Tailwind 4 و Gemini SDK.",
      icon: FileJson,
      badge: "تكوين حزم العمل Config",
      type: "JSON",
      size: "1.5 KB"
    },
    {
      name: "src/types.ts",
      label: "الأنماط والتعاريف الرياضية (types.ts)",
      description: "تعاريف الواجهات ومواصفات البيانات الفنية والمشتركة للتأكد من أمن التراسل وتناسق التايب سكريبت.",
      icon: Settings,
      badge: "تعريفات الموظفين Types",
      type: "TypeScript TypeScript",
      size: "3 KB"
    },
    {
      name: "metadata.json",
      label: "خصائص البوابة العامة والتراخيص (metadata.json)",
      description: "يحتوي على معرّف المشروع ووصف بوابة Remix للموارد البشرية وتفعيلات التراخيص العامة.",
      icon: FileJson,
      badge: "خصائص التطوير Metadata",
      type: "JSON",
      size: "0.5 KB"
    }
  ];

  const handleDownload = (filename: string) => {
    // Generate a secure download URL
    const url = `/api/system/download?file=${encodeURIComponent(filename)}`;
    
    // Create an anchor element and trigger download
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename.split("/").pop() || filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6" dir="rtl">
      
      {/* Header Banner */}
      <div className="bg-white p-6 border border-slate-200 rounded-2xl shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] bg-sky-50 text-sky-700 border border-sky-100 px-2 py-0.5 rounded-md font-extrabold uppercase shrink-0">
            مركز الصيانة والملفات الكلية
          </span>
          <h2 className="text-xl font-black text-slate-900 mt-1">مركز المزامنة وتحميل ملفات النظام</h2>
          <p className="text-xs text-slate-500 mt-1">
            من هنا يمكنك تحميل كود المصدر الحالي أو كشوفات قاعدة البيانات المحلية بشكل مباشر للحفاظ على أمان البيانات.
          </p>
        </div>
        
        <div className="flex items-center gap-1.5 self-start md:self-auto text-xs bg-slate-900 text-slate-100 px-3.5 py-1.5 rounded-xl border border-slate-800">
          <FolderLock className="w-4 h-4 text-sky-400" />
          <span>جلسة المزامنة آمنة ومعتمدة</span>
        </div>
      </div>

      {/* Main Grid: Info and Downloads List */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left column (2 cols in XL): File download list */}
        <div className="xl:col-span-2 space-y-4">
          <div className="bg-white p-5 border border-slate-200 rounded-2xl shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
                روافد وأكواد المشروع الفردية المتاحة للتحميل الفوري
              </h3>
              <span className="text-[10px] bg-slate-150 text-slate-500 font-bold px-2 py-0.5 rounded-md">
                {systemFiles.length} ملفات مدرجة
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {systemFiles.map((file) => {
                const Icon = file.icon;
                return (
                  <div 
                    key={file.name} 
                    className="p-4 border border-slate-100 hover:border-slate-200 hover:bg-slate-50/20 rounded-xl transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="p-2.5 bg-slate-50 text-slate-600 rounded-xl border border-slate-200/60 shrink-0 mt-0.5">
                        <Icon className="w-5 h-5 text-slate-700" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-xs font-black text-slate-900">{file.label}</h4>
                          <span className="px-1.5 py-0.5 text-[8px] font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-100 rounded">
                            {file.badge}
                          </span>
                          <span className="px-1.5 py-0.5 text-[8px] font-bold bg-slate-100 text-slate-500 rounded font-mono">
                            {file.type}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-1 lines-clamp-2 leading-relaxed">
                          {file.description}
                        </p>
                        <span className="text-[10px] text-slate-400 font-bold font-mono block mt-1">
                          حجم الملف المقدر: {file.size}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDownload(file.name)}
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer shrink-0 self-end sm:self-auto"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>تحميل الملف</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column (1 col in XL): Instructions for downloading entire project zip */}
        <div className="xl:col-span-1 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h4 className="text-xs font-black text-slate-800 border-b border-slate-100 pb-2.5 flex items-center gap-1.5">
              <BookOpen className="w-4.5 h-4.5 text-sky-500" />
              <span>تحميل المشروع بالكامل (ZIP)</span>
            </h4>
            
            <p className="text-[11px] text-slate-500 leading-relaxed text-right">
              لتنزيل الكود المصدري للمشروع بالكامل دفعة واحدة بصيغة مضغوطة متكاملة للتشغيل المحلي على جهازك، يرجى اتباع التعليمات التالية مباشرة من منصة <strong>Google AI Studio</strong>:
            </p>

            <div className="space-y-3 pt-2 text-right">
              <div className="flex gap-2.5">
                <span className="w-5 h-5 shrink-0 bg-sky-50 text-sky-600 rounded-full border border-sky-100 flex items-center justify-center font-bold text-[10px] font-mono mt-0.5">
                  1
                </span>
                <p className="text-[11px] text-slate-600 font-medium">
                  انقر فوق أيقونة <strong>Settings (الإعدادات)</strong> الموجودة في الجزء العلوي الأيمن من نافذة AI Studio.
                </p>
              </div>

              <div className="flex gap-2.5">
                <span className="w-5 h-5 shrink-0 bg-sky-50 text-sky-600 rounded-full border border-sky-100 flex items-center justify-center font-bold text-[10px] font-mono mt-0.5">
                  2
                </span>
                <p className="text-[11px] text-slate-600 font-medium">
                  اختر خيار <strong>Export</strong> لتصدير الملفات. يمكنك اختيار تنزيل كملف معبأ ومضغوط <strong>Download as ZIP</strong> أو تصديره مباشرة إلى حسابك في <strong>GitHub</strong>.
                </p>
              </div>

              <div className="flex gap-2.5">
                <span className="w-5 h-5 shrink-0 bg-sky-50 text-sky-600 rounded-full border border-sky-100 flex items-center justify-center font-bold text-[10px] font-mono mt-0.5">
                  3
                </span>
                <p className="text-[11px] text-slate-600 font-medium">
                  عند تحميل الملف المضغوط وفك الضغط عنه، قم بتشغيل الأوامر التالية محلياً لتهيئة بيئة العمل:
                  <code className="block p-1.5 bg-slate-50 border border-slate-200 text-[10px] font-mono text-indigo-700 rounded-lg mt-1 text-center dir-ltr">
                    npm install && npm run dev
                  </code>
                </p>
              </div>
            </div>

            <div className="bg-slate-50/80 p-3.5 border border-dashed border-slate-200 rounded-xl flex items-start gap-2.5 text-slate-500 leading-relaxed text-[10.5px]">
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>
                نظام بوابة الموارد المتكامل ذو مرونة عالية، حيث يعمل بقاعدة بيانات JSON سريعة وخفيفة مثالية لسرعة الإدارة والعرض.
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
