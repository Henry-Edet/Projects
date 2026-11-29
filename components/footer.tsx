import Link from "next/link";
import { Github, Linkedin, Youtube, Gitlab } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-(--border)] py-8">
      <div className="container-page flex flex-col sm:flex-row flex-wrap justify-between items-center gap-6 sm:gap-4 text-center sm:text-left">
        <div className="text-sm text-(--ink-muted)]">
          © {new Date().getFullYear()} Henry Edet
        </div>

        <div className="flex gap-2 justify-center sm:justify-end">
          <Link
            href="https://github.com/Henry-Edet"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-(--ink-muted)] hover:text-(--ink)] hover:bg-(--bg-raised)] transition-all"
          >
            <Github className="h-5 w-5" />
          </Link>
          <Link
            href="https://www.linkedin.com/in/henry-edet-1b0513300/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-(--ink-muted)] hover:text-(--ink)] hover:bg-(--bg-raised)] transition-all"
          >
            <Linkedin className="h-5 w-5" />
          </Link>
          <Link
            href="https://www.youtube.com/@henryedcodes"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-(--ink-muted)] hover:text-(--ink)] hover:bg-(--bg-raised)] transition-all"
          >
            <Youtube className="h-5 w-5" />
          </Link>
          <Link
            href="https://gitlab.com/henry_Edet/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-(--ink-muted)] hover:text-(--ink)] hover:bg-(--bg-raised)] transition-all"
          >
            <Gitlab className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
