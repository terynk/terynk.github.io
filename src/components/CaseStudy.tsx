"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

type CaseStudyProps = {
  title: string;
  masthead: string;
  category: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  subtitle: string;
  body: string;
  details: string[];
  barcode: string;
  accent: "pink" | "teak" | "red";
};

export default function CaseStudy(study: CaseStudyProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <article className={`magazine-card accent-${study.accent}`}>
        <div className="magazine-masthead">
          <h3>{study.masthead}</h3>
          <p className="magazine-category">{study.category}</p>
        </div>
        <div className="magazine-art">
          <Image src={study.image} alt={study.imageAlt} fill unoptimized sizes="(max-width: 767px) 100vw, 33vw" />
        </div>
        <ul className="cover-highlights">
          {study.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <div className="magazine-footer">
          <div>
            <span className="case-label">Case study</span>
            <button type="button" className="read-article" onClick={() => setIsOpen(true)} aria-label={`Read article: ${study.title}`} aria-haspopup="dialog">
              Read Article <span aria-hidden="true">→</span>
            </button>
          </div>
          <div className="barcode" aria-hidden="true"><div className="barcode-strip" /><span>{study.barcode}</span></div>
        </div>
      </article>
      <dialog
        ref={dialogRef}
        className="reader-dialog"
        aria-labelledby={titleId}
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const bounds = event.currentTarget.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
              setIsOpen(false);
            }
          }
        }}
      >
        <div className="reader-content">
          <button type="button" className="reader-close" onClick={() => setIsOpen(false)} autoFocus>Close <span aria-hidden="true">×</span></button>
          <header className="reader-heading">
            <h2 id={titleId}>{study.title}</h2>
            <p>{study.subtitle}</p>
          </header>
          <div className="reader-art"><Image src={study.image} alt={study.imageAlt} fill unoptimized sizes="(max-width: 768px) 90vw, 800px" /></div>
          <p>{study.body}</p>
          <h3>Key Engineering Highlights</h3>
          <ul>{study.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          <footer className="reader-footer">
            <button type="button" className="btn-pill" onClick={() => setIsOpen(false)}>Close Article</button>
            <span>Teryn Kum Engineering Case Study</span>
          </footer>
        </div>
      </dialog>
    </>
  );
}
