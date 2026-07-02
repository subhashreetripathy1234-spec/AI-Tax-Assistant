"use client";

import { useState } from "react";
import styles from "./page.module.css";

const SAMPLE_DOCUMENT = `INVOICE

Steuerboard Demo GmbH
Musterstraße 12, 10115 Berlin, Germany
VAT ID: DE123456789

Invoice No: INV-2026-0417
Issue Date: 2026-06-14
Due Date: 2026-07-14

Bill To:
Kleine Bäckerei Schmidt
Bäckerweg 3, 80331 München

Description                          Qty    Unit Price    Net Amount
--------------------------------------------------------------------
Point-of-sale software license        1       €480.00        €480.00
Onboarding & setup (one-time)         1       €150.00        €150.00
Priority support (annual)             1       €120.00        €120.00
--------------------------------------------------------------------
Subtotal (Net)                                               €750.00
VAT (19%)                                                     €142.50
--------------------------------------------------------------------
Total Due                                                     €892.50

Payment Terms: 30 days net. Late payments incur 2% monthly interest.
Bank: Deutsche Musterbank, IBAN DE89 3704 0044 0532 0130 00`;

function renderAnswer(answer: string) {
  // Lightly highlight currency / numeric figures so cited numbers are
  // visually traceable back to the source document.
  const parts = answer.split(/(€\s?\d[\d.,]*|\b\d[\d.,]*%?\b)/g);
  return parts.map((part, i) =>
    /(€\s?\d[\d.,]*|\b\d[\d.,]*%?\b)/.test(part) ? (
      <span key={i} className="figure">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function Home() {
  const [documentText, setDocumentText] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const loadSample = () => {
    setDocumentText(SAMPLE_DOCUMENT);
    setQuestion("What is the total due, and when is payment late?");
  };

  const ask = async () => {
    setError(null);
    setAnswer(null);

    if (!documentText.trim() || !question.trim()) {
      setError("Paste a document and enter a question first.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documentText, question }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
      } else {
        setAnswer(data.answer);
      }
    } catch {
      setError("Could not reach the server. Is it running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.shell}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Ledger · AI Tax Document Assistant</p>
        <h1 className={styles.title}>
          Ask your documents. <em>Get grounded answers.</em>
        </h1>
        <p className={styles.subtitle}>
          Paste an invoice, receipt, or tax notice on the left and ask a question on the
          right. Ledger answers strictly from what&apos;s on the page — no invented
          figures, ever.
        </p>
      </header>

      <div className={styles.rule} />

      <div className={styles.card}>
        <div className={styles.pane}>
          <div className={styles.label}>
            <span>Source document</span>
            <button className={styles.sampleBtn} onClick={loadSample} type="button">
              Load sample invoice
            </button>
          </div>
          <textarea
            className={styles.textarea}
            placeholder="Paste the text of an invoice, receipt, or tax document here…"
            value={documentText}
            onChange={(e) => setDocumentText(e.target.value)}
          />
        </div>

        <div className={`${styles.pane} ${styles.divider}`}>
          <div className={styles.label}>
            <span>Question</span>
          </div>
          <div className={styles.questionRow}>
            <input
              className={styles.input}
              placeholder="e.g. What is the VAT amount?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && ask()}
            />
            <button className={styles.askBtn} onClick={ask} disabled={loading} type="button">
              {loading ? "Reading…" : "Ask"}
            </button>
          </div>

          <div className={styles.label}>
            <span>Answer</span>
          </div>
          <div className={styles.answerBox}>
            {error && <p className={styles.error}>{error}</p>}
            {!error && answer && (
              <p className={styles.answerText}>{renderAnswer(answer)}</p>
            )}
            {!error && !answer && !loading && (
              <p className={styles.placeholder}>
                Your answer will appear here, with every figure traceable to the source.
              </p>
            )}
            {loading && <p className={styles.placeholder}>Reading the document…</p>}
          </div>
        </div>
      </div>

      <p className={styles.footer}>
        Built with Next.js &amp; the Anthropic Claude API — deployed on Vercel.
      </p>
    </main>
  );
}
