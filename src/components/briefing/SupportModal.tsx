import React, { useState } from 'react';
import { Check, Copy, Mail, MessageCircle, X } from 'lucide-react';
import { SUPPORT_EMAIL } from '../../data/gearMock';
import {
  COORDINATOR_PHONE,
  SUPPORT_PAYMENT_SLOTS,
  UnitBriefingStrings,
} from '../../i18n/unitBriefingUi';
import { buildWhatsAppUrl } from '../../lib/gearWhatsapp';
import { GearLang } from '../../i18n/gearUi';

interface SupportModalProps {
  isOpen: boolean;
  lang: GearLang;
  t: UnitBriefingStrings;
  onClose: () => void;
}

export default function SupportModal({
  isOpen,
  lang,
  t,
  onClose,
}: SupportModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const whatsappMessage =
    lang === 'ru'
      ? 'Привет! Увидел страницу DVORA UNIT и хочу помочь с экипировкой для ребят.'
      : 'Hi! I saw the DVORA UNIT page and would like to help equip the guys.';

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage, COORDINATOR_PHONE);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md rounded-t-2xl sm:rounded-xl border border-[#4a4e52]/60 bg-[#1A1A19] p-5 sm:p-6 text-[#e5e2e1] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h3
              id="support-modal-title"
              className="font-display text-xl font-bold text-[#e5e2e1]"
            >
              {t.modalTitle}
            </h3>
            <p className="mt-1 text-sm text-[#c2c9bc] leading-relaxed">
              {t.modalSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modalCloseBtn}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#4a4e52]/60 bg-[#121212] text-[#c2c9bc] hover:border-[#bccca1] hover:text-[#bccca1] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#bccca1] px-4 py-3.5 text-sm font-semibold text-[#121212] transition-colors hover:bg-[#d8e8bb]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>{t.modalWhatsappBtn}</span>
          </a>
          <p className="text-center text-xs text-[#8f9287]">
            {t.modalWhatsappHint}
          </p>

          <div className="rounded-lg border border-[#4a4e52]/40 bg-[#121212] px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[11px] text-[#8f9287]">
                {t.modalEmailLabel}
              </div>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-sm font-medium text-[#bccca1] hover:underline break-all block"
              >
                {SUPPORT_EMAIL}
              </a>
            </div>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              aria-label={t.modalEmailLabel}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#4a4e52]/50 text-[#c2c9bc] hover:border-[#bccca1] hover:text-[#bccca1]"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="pt-2">
            <div className="text-xs font-medium text-[#c2c9bc] mb-2">
              {t.modalPaymentsTitle}
            </div>
            <div className="space-y-2">
              {SUPPORT_PAYMENT_SLOTS.map((slot) => {
                const isCopied = copiedId === slot.id;
                return (
                  <div
                    key={slot.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#4a4e52]/40 bg-[#121212] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] text-[#8f9287]">
                        {slot.label}
                      </div>
                      <div className="text-xs font-mono text-[#e5e2e1] break-words">
                        {slot.value}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(slot.id, slot.value)}
                      className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-[#4a4e52]/50 bg-[#1A1A19] px-2.5 text-xs text-[#c2c9bc] hover:border-[#bccca1] hover:text-[#bccca1] transition-colors cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#bccca1]" />
                          <span className="text-[#bccca1]">
                            {t.modalCopiedBtn}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.modalCopyBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
