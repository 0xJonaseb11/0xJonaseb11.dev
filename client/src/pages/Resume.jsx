import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMinus, FiPlus, FiX } from "react-icons/fi";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import resumeFile from "portfolio-resume";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export default function Resume() {
  const { pathname, state } = useLocation();
  const container = useRef(null);
  const [width, setWidth] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="reader">
      <div className="reader-tools flex items-center justify-between">
        <h1>Résumé</h1>
        <div className="flex items-center">
          <button className="icon" aria-label="Zoom out" disabled={zoom === 1}
            onClick={() => setZoom(zoom - 0.25)}><FiMinus /></button>
          <button className="scale" aria-label="Fit to width" onClick={() => setZoom(1)}>{zoom * 100}%</button>
          <button className="icon" aria-label="Zoom in" disabled={zoom === 2.5}
            onClick={() => setZoom(zoom + 0.25)}><FiPlus /></button>
          <Link className="icon ml-3" to={state?.fromExperience ? "/#experience" : pathname} replace aria-label="Close résumé"><FiX /></Link>
        </div>
      </div>
      <div ref={container} className="document">
        <Document file={resumeFile} externalLinkTarget="_blank" externalLinkRel="noopener noreferrer"
          loading={<p role="status">Loading résumé…</p>}
          error={<p role="alert">Couldn’t load the résumé. <button className="underline" onClick={() => window.location.reload()}>Try again</button></p>}
          onLoadSuccess={({ numPages }) => setPageCount(numPages)}>
          {width > 0 && Array.from({ length: pageCount }, (_, index) => (
            <Page key={index} pageNumber={index + 1} width={Math.round(width * zoom)}
              loading={<p role="status">Loading page {index + 1}…</p>} />
          ))}
        </Document>
      </div>
    </section>
  );
}
