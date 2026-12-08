import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ExternalLink,
  FileImage,
  FileText,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  DEFAULT_UPLOAD_SAMPLE_EXPLANATION,
  INITIAL_HEALTH_REPORTS,
  REPORT_CATEGORIES,
} from '../../data/reportsMock';
import { HealthReportItem, ReportCategory } from '../../types/reports';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ConfirmDialog,
  Input,
} from '../ui';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ReportsManagerSection() {
  const [reports, setReports] = useState<HealthReportItem[]>(INITIAL_HEALTH_REPORTS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_HEALTH_REPORTS[0].id);
  const [activeCategory, setActiveCategory] = useState<ReportCategory>('All');

  // Upload Form State
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] =
    useState<Exclude<ReportCategory, 'All'>>('Blood Panel');
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState('');
  const [explanationRefreshCount, setExplanationRefreshCount] = useState(0);
  const [isRefreshingPreview, setIsRefreshingPreview] = useState(false);
  const [pendingDeleteReport, setPendingDeleteReport] =
    useState<HealthReportItem | null>(null);

  const filteredReports = useMemo(() => {
    if (activeCategory === 'All') return reports;
    return reports.filter((r) => r.category === activeCategory);
  }, [reports, activeCategory]);

  const selectedReport = useMemo(
    () => reports.find((r) => r.id === selectedId) ?? filteredReports[0] ?? null,
    [reports, selectedId, filteredReports]
  );

  const handleFileSelect = (file: File | undefined) => {
    if (!file) return;
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    const isImage = file.type.startsWith('image/');
    if (!isPdf && !isImage) {
      setUploadError('Please select a PDF document or an image file (PNG, JPG, WEBP).');
      return;
    }

    setUploadError('');
    setPendingFile(file);
    if (!uploadTitle.trim()) {
      setUploadTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' '));
    }
  };

  const handleAddReport = (event: React.FormEvent) => {
    event.preventDefault();
    if (!pendingFile) {
      setUploadError('Please choose a PDF or image file to upload locally.');
      return;
    }

    const isPdf =
      pendingFile.type === 'application/pdf' ||
      pendingFile.name.toLowerCase().endsWith('.pdf');
    const objectUrl = URL.createObjectURL(pendingFile);
    const todayLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });

    const newReport: HealthReportItem = {
      id: `rep-${Date.now()}`,
      title: uploadTitle.trim() || pendingFile.name,
      category: uploadCategory,
      date: todayLabel,
      fileName: pendingFile.name,
      fileType: isPdf ? 'pdf' : 'image',
      fileSize: formatBytes(pendingFile.size),
      previewUrl: objectUrl,
      isDemoSample: false,
      markers: [
        {
          name: 'Local File Preview Only',
          value: 'Not Parsed',
          reference: 'Demo Mode',
          status: 'Nominal',
        },
      ],
      sampleExplanation: DEFAULT_UPLOAD_SAMPLE_EXPLANATION,
    };

    setReports((prev) => [newReport, ...prev]);
    setSelectedId(newReport.id);
    setActiveCategory('All');
    setPendingFile(null);
    setUploadTitle('');
    setUploadError('');
  };

  const handleDeleteReport = (report: HealthReportItem) => {
    if (report.previewUrl) {
      URL.revokeObjectURL(report.previewUrl);
    }
    setReports((prev) => {
      const next = prev.filter((item) => item.id !== report.id);
      if (selectedId === report.id) {
        setSelectedId(next[0]?.id ?? '');
      }
      return next;
    });
  };

  return (
    <div className="space-y-6">
      {/* Upload Report Card */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Upload Health Report</CardTitle>
            <CardDescription>
              Select a local PDF or image report to preview in your browser. Files remain
              strictly local in React state.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleAddReport}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf,image/*"
              onChange={(e) => {
                handleFileSelect(e.target.files?.[0]);
                e.target.value = '';
              }}
              className="hidden"
              aria-hidden="true"
            />

            <div className="md:col-span-4">
              <Input
                label="Report Title"
                value={uploadTitle}
                onChange={(e) => setUploadTitle(e.target.value)}
                placeholder="e.g., Metabolic Lab Results"
              />
            </div>

            <div className="md:col-span-3 flex flex-col gap-1.5">
              <label
                htmlFor="report-category-select"
                className="text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Category
              </label>
              <select
                id="report-category-select"
                value={uploadCategory}
                onChange={(e) =>
                  setUploadCategory(e.target.value as Exclude<ReportCategory, 'All'>)
                }
                className="h-10 px-3 rounded-xl bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-[#059669]"
              >
                {REPORT_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 flex flex-col gap-1.5">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                File (PDF or Image)
              </span>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="h-10 px-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:border-[#059669] text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-2 truncate cursor-pointer transition-colors"
              >
                <Upload className="w-4 h-4 text-[#059669] shrink-0" />
                <span className="truncate">
                  {pendingFile ? pendingFile.name : 'Choose PDF or Image...'}
                </span>
              </button>
            </div>

            <div className="md:col-span-2">
              <Button type="submit" variant="primary" className="w-full">
                Add Report
              </Button>
            </div>
          </form>

          {uploadError && (
            <p className="text-xs text-rose-600 dark:text-rose-400 mt-3">{uploadError}</p>
          )}
        </CardContent>
      </Card>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5">
        {REPORT_CATEGORIES.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#059669] text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Report History + Detail View Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Report History */}
        <Card className="lg:col-span-5">
          <CardHeader className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
            <div>
              <CardTitle>Report History</CardTitle>
              <CardDescription className="tabular-nums">
                {filteredReports.length} report(s) available
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="px-0 pb-2">
            {filteredReports.length > 0 ? (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {filteredReports.map((rep) => {
                  const isActive = selectedReport?.id === rep.id;
                  return (
                    <li
                      key={rep.id}
                      className={`px-5 py-3.5 flex items-start justify-between gap-3 transition-colors ${
                        isActive
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/35'
                          : 'hover:bg-slate-50/75 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedId(rep.id)}
                        className="flex items-start gap-3 text-left min-w-0 flex-1 cursor-pointer"
                      >
                        <span className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#059669] dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                          {rep.fileType === 'pdf' ? (
                            <FileText className="w-4 h-4" />
                          ) : (
                            <FileImage className="w-4 h-4" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`text-sm font-semibold truncate ${
                              isActive
                                ? 'text-[#065F46] dark:text-emerald-300'
                                : 'text-slate-900 dark:text-white'
                            }`}
                          >
                            {rep.title}
                          </p>
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-1">
                            <span>{rep.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{rep.date}</span>
                            <span aria-hidden="true">·</span>
                            <span className="uppercase font-mono text-[11px]">
                              {rep.fileType}
                            </span>
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPendingDeleteReport(rep)}
                        aria-label={`Delete ${rep.title}`}
                        className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:text-rose-400 dark:hover:bg-rose-950/40 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="px-6 py-10 text-center">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  No reports in this category
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Upload a PDF/image report above or switch category filters.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Right: Report Detail View & Sample Explanation Preview */}
        <div className="lg:col-span-7 space-y-6">
          {selectedReport ? (
            <>
              <Card>
                <CardHeader className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle className="truncate">{selectedReport.title}</CardTitle>
                      <Badge variant={selectedReport.isDemoSample ? 'neutral' : 'emerald'}>
                        {selectedReport.isDemoSample ? 'Sample Report' : 'Local Upload'}
                      </Badge>
                    </div>
                    <CardDescription>
                      {selectedReport.category} · {selectedReport.date} ·{' '}
                      {selectedReport.fileName} ({selectedReport.fileSize})
                    </CardDescription>
                  </div>
                </CardHeader>

                <CardContent className="pt-5 space-y-5">
                  {/* File Preview where supported */}
                  {selectedReport.previewUrl ? (
                    selectedReport.fileType === 'image' ? (
                      <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 max-h-80 flex items-center justify-center">
                        <img
                          src={selectedReport.previewUrl}
                          alt={selectedReport.title}
                          referrerPolicy="no-referrer"
                          className="max-h-80 w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                          <iframe
                            src={selectedReport.previewUrl}
                            title={selectedReport.title}
                            className="w-full h-72"
                          />
                        </div>
                        <div className="flex justify-end">
                          <a
                            href={selectedReport.previewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#059669] hover:text-[#065F46] dark:text-emerald-400"
                          >
                            <span>Open PDF in new tab</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    )
                  ) : (
                    /* Clean Sample Biomarker Table for Pre-Seeded Demo Reports */
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500">
                            <th className="py-2 pr-4">Sample Marker</th>
                            <th className="py-2 pr-4">Result</th>
                            <th className="py-2 pr-4">Reference Band</th>
                            <th className="py-2 text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
                          {selectedReport.markers.map((marker) => (
                            <tr key={marker.name}>
                              <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-white">
                                {marker.name}
                              </td>
                              <td className="py-2.5 pr-4 font-mono text-slate-700 dark:text-slate-200 tabular-nums">
                                {marker.value}
                              </td>
                              <td className="py-2.5 pr-4 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                                {marker.reference}
                              </td>
                              <td className="py-2.5 text-right">
                                <Badge variant="emerald">{marker.status}</Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Sample AI Report Explanation Preview */}
              <Card>
                <CardHeader className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle>Sample Report Explanation Preview</CardTitle>
                      <Badge variant="amber">Demo Content</Badge>
                    </div>
                    <CardDescription>
                      Illustrative educational summary format — not genuine clinical report
                      analysis.
                    </CardDescription>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    isLoading={isRefreshingPreview}
                    onClick={() => {
                      setIsRefreshingPreview(true);
                      setTimeout(() => {
                        setExplanationRefreshCount((c) => c + 1);
                        setIsRefreshingPreview(false);
                      }, 450);
                    }}
                    leftIcon={<Sparkles className="w-3.5 h-3.5" />}
                  >
                    Refresh Preview
                  </Button>
                </CardHeader>

                <CardContent className="pt-5 space-y-5">
                  <div className="p-3.5 rounded-xl bg-amber-50/75 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/45 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-900 dark:text-amber-200/90 leading-relaxed">
                      <strong>Demo Notice:</strong> No actual medical report has been
                      analyzed by AI. Review all laboratory reports directly with a licensed
                      physician or qualified healthcare professional.
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                      Sample Summary
                      {explanationRefreshCount > 0 ? ` (Preview #${explanationRefreshCount + 1})` : ''}
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {selectedReport.sampleExplanation.overview}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                        Sample Nutrition Context
                      </p>
                      <ul className="space-y-2">
                        {selectedReport.sampleExplanation.nutritionTakeaways.map((item) => (
                          <li
                            key={item}
                            className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex items-start gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#059669] mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs font-semibold tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                        Questions for Your Doctor
                      </p>
                      <ul className="space-y-2">
                        {selectedReport.sampleExplanation.clinicianQuestions.map((q) => (
                          <li
                            key={q}
                            className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex items-start gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 shrink-0" />
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card padding="lg" className="text-center">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Select or upload a report to inspect its details
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Uploaded PDF and image files preview directly in the browser.
              </p>
            </Card>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(pendingDeleteReport)}
        title="Delete health report?"
        description={
          pendingDeleteReport
            ? `Remove "${pendingDeleteReport.title}" from your local report history?`
            : ''
        }
        confirmLabel="Delete Report"
        onConfirm={() => {
          if (pendingDeleteReport) {
            handleDeleteReport(pendingDeleteReport);
          }
          setPendingDeleteReport(null);
        }}
        onCancel={() => setPendingDeleteReport(null)}
      />
    </div>
  );
}
