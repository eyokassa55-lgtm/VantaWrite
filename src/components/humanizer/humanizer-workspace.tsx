"use client";

import { useAuth } from "@clerk/nextjs";
import {
  ClipboardPaste,
  Clock3,
  FileDiff,
  Copy,
  Download,
  Check,
  Loader2,
  Sparkles,
  ChevronDown,
  PenLine,
  Trash2,
  CloudUpload,
  FileText,
  WandSparkles,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { useCreditBalance } from "@/hooks/use-credit-balance";
import { useHumanizeLanguage } from "@/hooks/use-humanize-language";
import { isClerkEnabled } from "@/lib/auth-config";
import { ROUTES } from "@/lib/constants";
import {
  createEditorVersion,
  readEditorVersions,
  writeEditorVersions,
  type EditorVersion,
} from "@/lib/editor-versions";
import {
  DEFAULT_HUMANIZE_DETECTOR,
  type HumanizeDetectorId,
} from "@/lib/humanize-detectors";
import {
  hasPaidHumanizerAccess,
  isPaidHumanizeLanguage,
} from "@/lib/humanize-access";
import { HumanizeStreamError, readHumanizeSse } from "@/lib/humanize-stream";
import { countWords, HUMANIZER_ERRORS } from "@/lib/humanizer";
import type { ApiErrorResponse, HumanizeResponse } from "@/types";
import type { Editor } from "@tiptap/react";
import { HumanizerDetectorTargets } from "./humanizer-detector-targets";
import {
  HumanizerEditorToolbar,
  type EditorDocStatus,
} from "./humanizer-editor-toolbar";
import {
  HumanizerRichEditor,
  type HumanizerRichEditorHandle,
} from "./humanizer-rich-editor";
import { HumanizerVersionHistory } from "./humanizer-version-history";
import { RewriteChanges } from "./rewrite-changes";
import { LanguagePicker } from "./language-picker";

const EDITOR_STYLES = [
  { id: "auto", label: "Standard" },
  { id: "academic", label: "Academic" },
  { id: "professional", label: "Professional" },
  { id: "friendly", label: "Friendly" },
  { id: "formal", label: "Formal" },
  { id: "casual", label: "Casual" },
  { id: "creative", label: "Creative" },
] as const;

type EditorStyleId = (typeof EDITOR_STYLES)[number]["id"];

export function HumanizerWorkspace() {
  if (!isClerkEnabled) {
    return <HumanizerWorkspaceInner isSignedIn />;
  }

  return <HumanizerWorkspaceWithAuth />;
}

function HumanizerWorkspaceWithAuth() {
  const { isSignedIn } = useAuth();
  return <HumanizerWorkspaceInner isSignedIn={Boolean(isSignedIn)} />;
}

function HumanizerWorkspaceInner({ isSignedIn }: { isSignedIn: boolean }) {
  const router = useRouter();
  const { credits } = useCreditBalance(isSignedIn && isClerkEnabled);
  const paidUnlocked = hasPaidHumanizerAccess(credits?.plan);
  const { language, setLanguage } = useHumanizeLanguage();

  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [style, setStyle] = useState<EditorStyleId>("auto");
  const [detector, setDetector] = useState<HumanizeDetectorId>(
    DEFAULT_HUMANIZE_DETECTOR,
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState<"input" | "output" | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [inputEditor, setInputEditor] = useState<Editor | null>(null);
  const [docStatus, setDocStatus] = useState<EditorDocStatus>("ready");
  const [versions, setVersions] = useState<EditorVersion[]>([]);
  const [compare, setCompare] = useState(false);
  const [dropping, setDropping] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  const inputEditorRef = useRef<HumanizerRichEditorHandle>(null);
  const outputEditorRef = useRef<HumanizerRichEditorHandle>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isProcessingRef = useRef(false);
  const requestIdRef = useRef<string | null>(null);
  const requestKeyRef = useRef<string | null>(null);
  const revealTargetRef = useRef("");
  const revealShownRef = useRef("");
  const revealRafRef = useRef(0);

  const inputWordCount = countWords(input);
  const upgradeHref = isSignedIn ? ROUTES.pricing : ROUTES.signIn;
  const skipStatusRef = useRef(false);

  useEffect(() => {
    setVersions(readEditorVersions());
  }, []);

  useEffect(() => {
    if (docStatus !== "saved") return;
    const timer = window.setTimeout(() => setDocStatus("ready"), 2000);
    return () => window.clearTimeout(timer);
  }, [docStatus]);

  useEffect(() => {
    if (paidUnlocked) return;
    if (style !== "auto") setStyle("auto");
    if (isPaidHumanizeLanguage(language)) setLanguage("en");
  }, [language, paidUnlocked, setLanguage, style]);

  const notifyStatus = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const stopReveal = () => {
    if (revealRafRef.current) {
      window.cancelAnimationFrame(revealRafRef.current);
      revealRafRef.current = 0;
    }
  };

  const paintReveal = (text: string) => {
    skipStatusRef.current = true;
    outputEditorRef.current?.setStreamText(text);
    skipStatusRef.current = false;
    setOutput(text);
  };

  const pumpReveal = useCallback(function pumpReveal() {
    const target = revealTargetRef.current;
    const shown = revealShownRef.current;
    if (shown === target) {
      revealRafRef.current = 0;
      return;
    }
    if (!target.startsWith(shown)) {
      revealShownRef.current = target;
      paintReveal(target);
      revealRafRef.current = 0;
      return;
    }
    const remaining = target.length - shown.length;
    const step =
      remaining > 160 ? 24 : remaining > 48 ? 10 : remaining > 12 ? 4 : 2;
    revealShownRef.current = target.slice(0, shown.length + step);
    paintReveal(revealShownRef.current);
    revealRafRef.current = window.requestAnimationFrame(pumpReveal);
  }, []);

  const queueReveal = useCallback(
    (text: string) => {
      revealTargetRef.current = text;
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        revealShownRef.current = text;
        paintReveal(text);
        return;
      }
      if (!revealRafRef.current) {
        revealRafRef.current = window.requestAnimationFrame(pumpReveal);
      }
    },
    [pumpReveal],
  );

  const finishReveal = useCallback((text: string) => {
    stopReveal();
    revealTargetRef.current = text;
    revealShownRef.current = text;
    skipStatusRef.current = true;
    outputEditorRef.current?.setHumanizedText(text);
    skipStatusRef.current = false;
    setOutput(text);
  }, []);

  useEffect(() => {
    return () => {
      if (revealRafRef.current) {
        window.cancelAnimationFrame(revealRafRef.current);
        revealRafRef.current = 0;
      }
    };
  }, []);

  const handleRefine = useCallback(async () => {
    if (isProcessingRef.current) return;

    if (!isSignedIn) {
      router.push(ROUTES.signIn);
      return;
    }

    const text = (inputEditorRef.current?.getText() ?? input).trim();
    if (!text) {
      setError(HUMANIZER_ERRORS.empty);
      return;
    }

    if (isPaidHumanizeLanguage(language) && !paidUnlocked) {
      notifyStatus("Upgrade to unlock this language.");
      router.push(upgradeHref);
      return;
    }

    setError(null);
    stopReveal();
    revealTargetRef.current = "";
    revealShownRef.current = "";
    skipStatusRef.current = true;
    outputEditorRef.current?.clear();
    skipStatusRef.current = false;
    setCompare(false);
    setOutput("");
    setDocStatus("humanizing");
    isProcessingRef.current = true;
    setIsProcessing(true);

    requestIdRef.current = crypto.randomUUID();
    requestKeyRef.current = text;

    const body = JSON.stringify({
      text,
      requestId: requestIdRef.current,
      language,
      tone: style === "auto" ? undefined : style,
      detector,
    });

    const requestHumanize = (stream: boolean) =>
      fetch("/api/humanize", {
        method: "POST",
        headers: {
          Accept: stream ? "text/event-stream" : "application/json",
          "Content-Type": "application/json",
        },
        body,
      });

    try {
      let res: Response;
      try {
        res = await requestHumanize(true);
      } catch {
        res = await requestHumanize(false);
      }

      const contentType = res.headers.get("content-type") ?? "";
      let result: HumanizeResponse | null = null;

      if (contentType.includes("text/event-stream")) {
        try {
          result = await readHumanizeSse(res, queueReveal);
        } catch (error) {
          if (error instanceof HumanizeStreamError) {
            if (error.code === "NO_WIKIPEDIA_MATCH") {
              setError(null);
              return;
            }
            if (error.code === "PAID_FEATURE") {
              setError(error.message || "Upgrade to unlock this feature.");
              router.push(ROUTES.pricing);
              return;
            }
            const partial = revealShownRef.current.trim();
            if (partial) {
              finishReveal(partial);
              setError(null);
              return;
            }
            setError(error.message || "Humanization failed. Please try again.");
            return;
          }
          throw error;
        }
      } else {
        const raw = await res.text();
        let data: HumanizeResponse | ApiErrorResponse | null = null;
        try {
          data = raw
            ? (JSON.parse(raw) as HumanizeResponse | ApiErrorResponse)
            : null;
        } catch {
          setError(
            res.status >= 500
              ? "The humanizer timed out or hit a server error. Please try again."
              : "The humanizer returned an unexpected response. Please try again.",
          );
          return;
        }

        if (!res.ok) {
          const apiError = (data ?? {}) as ApiErrorResponse;
          if (apiError.code === "NO_WIKIPEDIA_MATCH") {
            setError(null);
            return;
          }
          if (apiError.code === "PAID_FEATURE") {
            setError(apiError.error || "Upgrade to unlock this feature.");
            router.push(ROUTES.pricing);
            return;
          }
          setError(apiError.error || "Humanization failed. Please try again.");
          return;
        }

        if (!data || !("output" in data) || typeof data.output !== "string") {
          setError(
            "The humanizer returned an empty response. Please try again.",
          );
          return;
        }

        result = data as HumanizeResponse;
      }

      if (!result || typeof result.output !== "string") {
        setError("The humanizer returned an empty response. Please try again.");
        return;
      }

      requestIdRef.current = null;
      requestKeyRef.current = null;
      finishReveal(result.output);
      setDocStatus("ready");
      notifyStatus(
        result.creditsCharged > 0
          ? `Humanized ${result.wordCount} words. ${result.creditsCharged} credits used.`
          : "Humanized (no extra credits charged).",
      );
      window.dispatchEvent(new Event("vantawrite:credits-updated"));
    } catch {
      const partial = revealShownRef.current.trim();
      if (partial) {
        finishReveal(partial);
      } else {
        setError("The request took too long and was stopped. Try again.");
      }
    } finally {
      stopReveal();
      isProcessingRef.current = false;
      setIsProcessing(false);
      setDocStatus((current) => (current === "humanizing" ? "ready" : current));
    }
  }, [
    detector,
    input,
    isSignedIn,
    language,
    paidUnlocked,
    router,
    style,
    upgradeHref,
    queueReveal,
    finishReveal,
  ]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey)) return;

      if (event.key === "Enter" || event.key.toLowerCase() === "j") {
        event.preventDefault();
        handleRefine();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [handleRefine]);

  const handleInputTextChange = (text: string) => {
    setInput(text);
    if (!skipStatusRef.current && !isProcessingRef.current) {
      setDocStatus("unsaved");
    }
  };

  const handleOutputTextChange = (text: string) => {
    setOutput(text);
    if (!skipStatusRef.current && !isProcessingRef.current) {
      setDocStatus("unsaved");
    }
  };

  const handleSaveVersion = () => {
    if (!input.trim() && !output.trim()) return;
    const version = createEditorVersion({
      inputHtml: inputEditorRef.current?.getHtml() ?? "",
      outputHtml: outputEditorRef.current?.getHtml() ?? "",
      previewSource: input || output,
    });
    const next = [version, ...versions];
    writeEditorVersions(next);
    setVersions(next);
    setDocStatus("saved");
    notifyStatus("Version saved");
  };

  const handleRestoreVersion = (version: EditorVersion) => {
    skipStatusRef.current = true;
    setCompare(false);
    inputEditorRef.current?.setHtml(version.inputHtml);
    outputEditorRef.current?.setHtml(version.outputHtml);
    skipStatusRef.current = false;
    setHistoryOpen(false);
    setDocStatus("ready");
    notifyStatus("Version restored");
  };

  const handleDeleteVersion = (id: string) => {
    const next = versions.filter((version) => version.id !== id);
    writeEditorVersions(next);
    setVersions(next);
  };

  const handleStyleClick = (id: EditorStyleId) => {
    if (id === "auto" || paidUnlocked) {
      setStyle(id);
      return;
    }
    notifyStatus("Upgrade to unlock this writing style.");
    router.push(upgradeHref);
  };

  const handleCopy = async (source: "input" | "output") => {
    const text =
      source === "input"
        ? (inputEditorRef.current?.getText() ?? input)
        : (outputEditorRef.current?.getText() ?? output);
    if (!text.trim()) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(source);
      notifyStatus(
        source === "output" ? "Copied humanized output" : "Copied input text",
      );
      setTimeout(() => setCopied(null), 2000);
    } catch {
      notifyStatus(HUMANIZER_ERRORS.copy);
    }
  };

  const handleDownload = (source: "input" | "output") => {
    if (!isSignedIn) return;
    const text =
      source === "input"
        ? (inputEditorRef.current?.getText() ?? input)
        : (outputEditorRef.current?.getText() ?? output);
    if (!text.trim()) return;
    const filename =
      source === "output" ? "vantawriter-humanized.txt" : "vantawriter-draft.txt";
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
    notifyStatus(`Downloaded ${filename}`);
  };

  const readFile = (file: File) => {
    if (!isSignedIn) {
      router.push(ROUTES.signIn);
      return;
    }
    if (isProcessingRef.current) return;
    const reader = new FileReader();
    reader.onerror = () =>
      setError("Could not read this file. Try another file.");
    const draftBeforeRead = inputEditorRef.current?.getText();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === "string") {
        if (!result.trim()) {
          setError("This file is empty.");
          return;
        }
        if (
          isProcessingRef.current ||
          draftBeforeRead !== inputEditorRef.current?.getText()
        ) {
          notifyStatus("Your draft changed. Upload the file again.");
          return;
        }
        setError(null);
        setCompare(false);
        skipStatusRef.current = true;
        inputEditorRef.current?.setText(result);
        skipStatusRef.current = false;
        setDocStatus("unsaved");
        notifyStatus(`Uploaded "${file.name}" (${countWords(result)} words)`);
      }
    };

    reader.readAsText(file);

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleClear = () => {
    skipStatusRef.current = true;
    setCompare(false);
    inputEditorRef.current?.clear();
    outputEditorRef.current?.clear();
    skipStatusRef.current = false;
    setError(null);
    setDocStatus("ready");
    notifyStatus("Cleared editor");
  };

  const upload = () =>
    isSignedIn ? fileInputRef.current?.click() : router.push(ROUTES.signIn);
  async function paste() {
    try {
      const text = await navigator.clipboard.readText();
      if (text.trim()) inputEditorRef.current?.setText(text);
      else notifyStatus("Your clipboard is empty.");
    } catch {
      notifyStatus("Use Ctrl+V or Command+V to paste into the editor.");
    }
    inputEditorRef.current?.focus();
  }
  function actions(source: "input" | "output") {
    const empty = !(source === "input" ? input : output).trim();
    return (
      <>
        <button
          title={"Copy " + source}
          disabled={empty}
          onClick={() => handleCopy(source)}
        >
          {copied === source ? <Check /> : <Copy />}
        </button>
        <button
          title={"Download " + source}
          disabled={empty}
          onClick={() =>
            isSignedIn ? handleDownload(source) : router.push(ROUTES.signIn)
          }
        >
          <Download />
        </button>
      </>
    );
  }
  return (
    <div className="workbench">
      <input
        type="file"
        ref={fileInputRef}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) readFile(file);
        }}
        accept=".txt,.text,.md,.markdown,.doc,.docx,.pdf"
        hidden
      />
      <div className="modes">
        <div className="options">
          <label>
            {EDITOR_STYLES.find((item) => item.id === style)?.label}
            <ChevronDown size={15} />
            <select
              aria-label="Writing style"
              value={style}
              onChange={(e) =>
                handleStyleClick(e.target.value as EditorStyleId)
              }
            >
              {EDITOR_STYLES.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                  {!paidUnlocked && id !== "auto" ? " (Upgrade)" : ""}
                </option>
              ))}
            </select>
          </label>
          <button onClick={upload}>
            <CloudUpload size={16} />
            Upload
          </button>
        </div>
        <HumanizerDetectorTargets value={detector} onChange={setDetector} />
      </div>
      <div className="panes">
        <section>
          <header>
            <PenLine />
            <h2>Your text</h2>
            {input && (
              <>
                {actions("input")}
                <button
                  title="Clear editor"
                  disabled={isProcessing}
                  onClick={handleClear}
                >
                  <Trash2 />
                </button>
              </>
            )}
          </header>
          <div
            className={dropping ? "paper dropping" : "paper"}
            onDragOverCapture={(e) => {
              if (e.dataTransfer.types.includes("Files")) {
                e.preventDefault();
                e.stopPropagation();
                setDropping(true);
              }
            }}
            onDragLeave={(e) => {
              if (!(
                e.relatedTarget instanceof Node &&
                e.currentTarget.contains(e.relatedTarget)
              ))
                setDropping(false);
            }}
            onDropCapture={(e) => {
              if (!e.dataTransfer.types.includes("Files")) return;
              e.preventDefault();
              e.stopPropagation();
              setDropping(false);
              const files = e.dataTransfer.files;
              if (
                files.length !== 1 ||
                !/[.](txt|text|md|markdown)$/i.test(files[0].name)
              ) {
                setError("Drop one TXT or Markdown file at a time.");
                return;
              }
              if (
                input.trim() &&
                !window.confirm("Replace the current draft with this file?")
              )
                return;
              readFile(files[0]);
            }}
          >
            {dropping && (
              <div className="drop-message">
                <CloudUpload />
                Drop your text file here
              </div>
            )}
            <HumanizerRichEditor
              ref={inputEditorRef}
              ariaLabel="Input text"
              placeholder="Paste or type your text here..."
              onTextChange={handleInputTextChange}
              onEditor={setInputEditor}
            />
            {!input && (
              <div className="shortcuts">
                <span>
                  <FileText />
                </span>
                <h3>Give Your Draft Some Bite</h3>
                <p>Paste your text or drag a file here</p>
                <small>Drag and drop supports TXT and Markdown</small>
                <button className="primary-action" onClick={upload}>
                  <CloudUpload />
                  Upload Document
                </button>
                <div className="extras">
                  <button onClick={paste}>
                    <ClipboardPaste />
                    Paste text
                  </button>
                  <button
                    onClick={() =>
                      inputEditorRef.current?.setText(
                        "The implementation of green spaces in urban environments plays a significant role in enhancing the overall quality of life for residents. In addition to improving air quality, parks provide opportunities for physical activity and social interaction. Even a small garden can transform an unused corner of a neighborhood into a place where people gather.",
                      )
                    }
                  >
                    Try a sample
                  </button>
                </div>
              </div>
            )}
          </div>
          <footer>
            <span>
              {inputWordCount} {inputWordCount === 1 ? "word" : "words"}
            </span>
          </footer>
        </section>
        <section className="result" aria-busy={isProcessing}>
          <header>
            <Sparkles />
            <h2>Humanized</h2>
            {output && !isProcessing && (
              <button
                className="changes-toggle"
                aria-label="Show changes"
                aria-pressed={compare}
                onClick={() => setCompare(!compare)}
              >
                <FileDiff />
                Changes
              </button>
            )}
            {output && actions("output")}
          </header>
          <div className="paper">
            <HumanizerRichEditor
              ref={outputEditorRef}
              className={compare ? "hidden" : undefined}
              variant="output"
              ariaLabel="Humanized output"
              onTextChange={handleOutputTextChange}
            />
            {output && compare && (
              <RewriteChanges input={input} output={output} />
            )}
            {!output && (
              <div className="waiting" role="status">
                {isProcessing ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <WandSparkles />
                )}
                {isProcessing
                  ? "Rewriting your draft…"
                  : "Your humanized text will appear here"}
              </div>
            )}
          </div>
          {output && (
            <footer>
              <span>
                {countWords(output)}{" "}
                {countWords(output) === 1 ? "word" : "words"}
              </span>
              <button
                className="copy"
                disabled={!output}
                onClick={() => handleCopy("output")}
              >
                {copied === "output" ? <Check /> : <Copy />}{" "}
                {copied === "output" ? "Copied" : "Copy text"}
              </button>
            </footer>
          )}
        </section>
      </div>
      <div className="format-row">
        <HumanizerEditorToolbar
          editor={inputEditor}
          status={isProcessing ? "humanizing" : docStatus}
          onSaveVersion={handleSaveVersion}
          onOpenHistory={() => setHistoryOpen(true)}
          canSave={Boolean(input.trim() || output.trim())}
        />
        <button
          className="run primary-action"
          title="Humanize text (Ctrl + Enter)"
          disabled={isProcessing || !input.trim()}
          onClick={handleRefine}
        >
          {isProcessing ? (
            <Loader2 className="animate-spin" />
          ) : (
            <WandSparkles />
          )}
          {isProcessing ? "Humanizing…" : "Humanize Text"}
          <kbd>Ctrl+↵</kbd>
        </button>
      </div>
      <div className="doc-state">
        <span>
          Status:{" "}
          {isProcessing
            ? "Humanizing"
            : docStatus.charAt(0).toUpperCase() + docStatus.slice(1)}
        </span>
        {inputWordCount > 0 && (
          <div className="draft-stats" aria-label="Draft statistics">
            <span>{Array.from(input).length.toLocaleString()} characters</span>
            <span title="Estimated at 200 words per minute">
              <Clock3 size={13} /> {Math.ceil(inputWordCount / 200)} min read
            </span>
          </div>
        )}
        <LanguagePicker value={language} onChange={setLanguage} />
      </div>
      {error ? (
        <p role="alert" className="notice text-red-700">
          {error}
        </p>
      ) : statusMsg ? (
        <p role="status" className="notice">
          {statusMsg}
        </p>
      ) : null}
      <HumanizerVersionHistory
        open={historyOpen}
        versions={versions}
        onClose={() => setHistoryOpen(false)}
        onRestore={handleRestoreVersion}
        onDelete={handleDeleteVersion}
      />
    </div>
  );
}
