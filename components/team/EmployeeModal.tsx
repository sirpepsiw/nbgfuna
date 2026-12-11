"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { X } from "@phosphor-icons/react";
import { EmployeeProfile } from "@/components/team/EmployeeProfile";
import type { TeamMember } from "@/lib/team";

type EmployeeModalProps = {
  member: TeamMember;
  index: number;
  total: number;
  prev: TeamMember;
  next: TeamMember;
};

const CLOSE_FALLBACK_MS = 300;

export function EmployeeModal({ member, index, total, prev, next }: EmployeeModalProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closingTimer = useRef<number | null>(null);
  const navigatingBack = useRef(false);
  const [closing, setClosing] = useState(false);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      if (closingTimer.current !== null) {
        window.clearTimeout(closingTimer.current);
        closingTimer.current = null;
      }
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, [member.slug]);

  const goBack = () => {
    if (navigatingBack.current) return;
    navigatingBack.current = true;
    router.back();
  };

  const requestClose = () => {
    if (closing || navigatingBack.current) return;

    if (
      !dialogRef.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      goBack();
      return;
    }

    setClosing(true);
    closingTimer.current = window.setTimeout(goBack, CLOSE_FALLBACK_MS);
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) requestClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={`team-modal${closing ? " is-closing" : ""}`}
      aria-labelledby="team-modal-name"
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={handleBackdropClick}
    >
      <div
        key={member.slug}
        className="team-modal-panel"
        onAnimationEnd={(event) => {
          if (closing && event.target === event.currentTarget) {
            if (closingTimer.current !== null) {
              window.clearTimeout(closingTimer.current);
              closingTimer.current = null;
            }
            goBack();
          }
        }}
      >
        <button
          type="button"
          ref={closeButtonRef}
          onClick={requestClose}
          className="team-modal-close"
          aria-label="Cerrar perfil"
        >
          <X size={17} weight="bold" aria-hidden="true" />
        </button>

        <EmployeeProfile
          member={member}
          index={index}
          total={total}
          prev={prev}
          next={next}
          variant="modal"
          titleId="team-modal-name"
        />
      </div>
    </dialog>
  );
}
