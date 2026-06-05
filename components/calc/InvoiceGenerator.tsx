"use client";

import { useMemo, useState } from "react";
import { jsPDF } from "jspdf";
import { invoiceTotals, type InvoiceLine } from "@/lib/calculators";
import { formatGBP2 } from "@/lib/calc";
import { TextField, NumberField, SegmentedControl } from "@/components/ui";

type Line = InvoiceLine;

const emptyLine: Line = { description: "", quantity: 1, unitPrice: 0 };

export function InvoiceGenerator() {
  const [fromName, setFromName] = useState("Your Business Ltd");
  const [fromDetails, setFromDetails] = useState(
    "123 High Street\nLondon\nEC1A 1AA\nVAT: GB123456789"
  );
  const [toName, setToName] = useState("Client Name");
  const [toDetails, setToDetails] = useState("Client address\nTown\nPostcode");
  const [invoiceNo, setInvoiceNo] = useState("INV-001");
  const [date, setDate] = useState("2025-06-01");
  const [vatRate, setVatRate] = useState(0.2);
  const [lines, setLines] = useState<Line[]>([
    { description: "Consultancy services", quantity: 10, unitPrice: 75 },
  ]);

  const totals = useMemo(() => invoiceTotals(lines, vatRate), [lines, vatRate]);

  function updateLine(i: number, patch: Partial<Line>) {
    setLines((prev) => prev.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));
  }
  function addLine() {
    setLines((prev) => [...prev, { ...emptyLine }]);
  }
  function removeLine(i: number) {
    setLines((prev) => prev.filter((_, idx) => idx !== i));
  }

  function downloadPdf() {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const left = 48;
    let y = 60;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("INVOICE", left, y);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Invoice no: ${invoiceNo}`, 400, y - 12);
    doc.text(`Date: ${date}`, 400, y + 2);

    y += 36;
    doc.setFont("helvetica", "bold");
    doc.text("From", left, y);
    doc.text("Bill to", 300, y);
    doc.setFont("helvetica", "normal");
    y += 14;
    const fromBlock = [fromName, ...fromDetails.split("\n")];
    const toBlock = [toName, ...toDetails.split("\n")];
    const rows = Math.max(fromBlock.length, toBlock.length);
    for (let i = 0; i < rows; i++) {
      if (fromBlock[i]) doc.text(fromBlock[i], left, y + i * 13);
      if (toBlock[i]) doc.text(toBlock[i], 300, y + i * 13);
    }
    y += rows * 13 + 24;

    // Table header
    doc.setFont("helvetica", "bold");
    doc.text("Description", left, y);
    doc.text("Qty", 320, y, { align: "right" });
    doc.text("Unit", 410, y, { align: "right" });
    doc.text("Amount", 540, y, { align: "right" });
    y += 6;
    doc.line(left, y, 540, y);
    y += 16;
    doc.setFont("helvetica", "normal");

    lines.forEach((l) => {
      const amount = (l.quantity || 0) * (l.unitPrice || 0);
      doc.text(l.description || "—", left, y);
      doc.text(String(l.quantity || 0), 320, y, { align: "right" });
      doc.text(formatGBP2(l.unitPrice || 0), 410, y, { align: "right" });
      doc.text(formatGBP2(amount), 540, y, { align: "right" });
      y += 16;
    });

    y += 8;
    doc.line(360, y, 540, y);
    y += 18;
    doc.text("Subtotal", 410, y, { align: "right" });
    doc.text(formatGBP2(totals.subtotal), 540, y, { align: "right" });
    y += 16;
    doc.text(`VAT (${Math.round(vatRate * 100)}%)`, 410, y, { align: "right" });
    doc.text(formatGBP2(totals.vat), 540, y, { align: "right" });
    y += 18;
    doc.setFont("helvetica", "bold");
    doc.text("Total due", 410, y, { align: "right" });
    doc.text(formatGBP2(totals.total), 540, y, { align: "right" });

    doc.save(`${invoiceNo || "invoice"}.pdf`);
  }

  return (
    <div className="card overflow-hidden">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
        {/* Form */}
        <div className="border-b border-line p-6 md:p-8 lg:border-b-0 lg:border-r">
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField label="Your business name" value={fromName} onChange={setFromName} />
            <TextField label="Client name" value={toName} onChange={setToName} />
            <TextField
              label="Your details"
              value={fromDetails}
              onChange={setFromDetails}
              textarea
            />
            <TextField
              label="Client details"
              value={toDetails}
              onChange={setToDetails}
              textarea
            />
            <TextField label="Invoice number" value={invoiceNo} onChange={setInvoiceNo} />
            <TextField label="Date" value={date} onChange={setDate} placeholder="2025-06-01" />
          </div>

          <div className="mt-5">
            <SegmentedControl<string>
              label="VAT rate"
              value={String(vatRate)}
              onChange={(v) => setVatRate(parseFloat(v))}
              options={[
                { value: "0.2", label: "20%" },
                { value: "0.05", label: "5%" },
                { value: "0", label: "0% / None" },
              ]}
            />
          </div>

          <div className="mt-6">
            <span className="mb-2 block font-sans text-sm font-600 text-ink">
              Line items
            </span>
            <div className="space-y-3">
              {lines.map((l, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[1fr_auto] gap-3 rounded-md border-[1.5px] border-line p-3"
                >
                  <input
                    type="text"
                    value={l.description}
                    placeholder="Description"
                    onChange={(e) => updateLine(i, { description: e.target.value })}
                    className="field col-span-2 font-sans text-sm"
                    aria-label={`Line ${i + 1} description`}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <NumberField
                      label="Qty"
                      value={l.quantity}
                      onChange={(v) => updateLine(i, { quantity: v })}
                    />
                    <NumberField
                      label="Unit £"
                      value={l.unitPrice}
                      onChange={(v) => updateLine(i, { unitPrice: v })}
                      step={0.5}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeLine(i)}
                    className="self-end rounded-md border-[1.5px] border-line px-3 py-2 text-sm font-600 text-ink-soft transition hover:border-accent hover:text-accent"
                    aria-label={`Remove line ${i + 1}`}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addLine}
              className="mt-3 rounded-md border-[1.5px] border-dashed border-line px-4 py-2 text-sm font-600 text-brand transition hover:border-brand"
            >
              + Add line
            </button>
          </div>
        </div>

        {/* Preview / totals */}
        <div className="bg-bg/60 p-6 md:p-8">
          <h3 className="font-sans text-sm font-600 uppercase tracking-wider text-ink-soft">
            Summary
          </h3>
          <dl className="mt-4 space-y-3">
            <div className="flex justify-between gap-4 text-sm">
              <dt className="text-ink-soft">Subtotal</dt>
              <dd className="font-mono text-ink">{formatGBP2(totals.subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4 text-sm">
              <dt className="text-ink-soft">VAT ({Math.round(vatRate * 100)}%)</dt>
              <dd className="font-mono text-ink">{formatGBP2(totals.vat)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-line pt-3">
              <dt className="font-600 text-ink">Total due</dt>
              <dd className="font-mono text-lg font-600 text-brand">
                {formatGBP2(totals.total)}
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={downloadPdf}
            className="mt-7 w-full rounded-lg bg-brand px-5 py-3 font-sans font-600 text-white transition hover:bg-brand/90"
          >
            Download PDF invoice
          </button>
          <p className="mt-4 text-xs leading-relaxed text-ink-soft">
            Everything stays in your browser — nothing is uploaded. The PDF is
            generated locally on your device.
          </p>
        </div>
      </div>
    </div>
  );
}
