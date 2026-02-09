"use client";

import { useRef, useState, useCallback } from "react";

export function useExport() {
  const receiptRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);

  const captureReceipt = useCallback(async () => {
    const el = receiptRef.current;
    if (!el) return null;
    // Temporarily show the hidden receipt for capture
    el.style.position = "fixed";
    el.style.left = "-9999px";
    el.style.top = "0";
    el.style.display = "block";
    el.style.width = "420px";
    // Let the browser paint
    await new Promise((r) => setTimeout(r, 100));
    const html2canvas = (await import("html2canvas-pro")).default;
    const canvas = await html2canvas(el, {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
    });
    el.style.display = "none";
    return canvas;
  }, []);

  const exportAsImage = useCallback(async () => {
    setExporting(true);
    try {
      const canvas = await captureReceipt();
      if (!canvas) return;
      const link = document.createElement("a");
      link.download = `wings-session-${new Date().toISOString().slice(0, 10)}.png`;
      link.href = canvas.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setExporting(false);
    }
  }, [captureReceipt]);

  const exportAsPdf = useCallback(async () => {
    setExporting(true);
    try {
      const canvas = await captureReceipt();
      if (!canvas) return;
      const { jsPDF } = await import("jspdf");
      const imgWidth = 190; // mm (A4 with margins)
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      const pageHeight = 277; // mm (A4 usable height)
      const pdf = new jsPDF("p", "mm", "a4");
      let position = 10; // top margin
      let remaining = imgHeight;

      if (remaining <= pageHeight) {
        pdf.addImage(
          canvas.toDataURL("image/png"),
          "PNG",
          10,
          position,
          imgWidth,
          imgHeight
        );
      } else {
        while (remaining > 0) {
          const sliceHeight = Math.min(remaining, pageHeight);
          const sourceY = (imgHeight - remaining) * (canvas.height / imgHeight);
          const sourceH = sliceHeight * (canvas.height / imgHeight);

          const sliceCanvas = document.createElement("canvas");
          sliceCanvas.width = canvas.width;
          sliceCanvas.height = sourceH;
          const ctx = sliceCanvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(
              canvas,
              0,
              sourceY,
              canvas.width,
              sourceH,
              0,
              0,
              canvas.width,
              sourceH
            );
            pdf.addImage(
              sliceCanvas.toDataURL("image/png"),
              "PNG",
              10,
              10,
              imgWidth,
              sliceHeight
            );
          }

          remaining -= sliceHeight;
          if (remaining > 0) {
            pdf.addPage();
          }
        }
      }
      pdf.save(
        `wings-session-${new Date().toISOString().slice(0, 10)}.pdf`
      );
    } finally {
      setExporting(false);
    }
  }, [captureReceipt]);

  return {
    receiptRef,
    exporting,
    exportAsImage,
    exportAsPdf,
  };
}
