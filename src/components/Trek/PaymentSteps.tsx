'use client'

import { useState } from 'react'
import type { Payment } from '@/lib/treks'

/** How to pay the advance, as three numbered steps: UPI the amount to the
 *  named payee (number with a copy button), WhatsApp the screenshot with
 *  full name and age, and the seat is confirmed. */
export default function PaymentSteps({
  payment,
  whatsAppDisplay,
  labels,
}: {
  payment: Payment
  whatsAppDisplay: string
  labels: { heading: string; pay: string; send: string; confirm: string; copy: string; copied: string }
}) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(payment.upiNumber.replace(/\s/g, ''))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard blocked (insecure context, permissions): the number is on screen to copy by hand.
    }
  }

  return (
    <div className="mt-5 border-t border-line pt-4">
      <div className="text-[11px] tracking-[.14em] text-moss-500 uppercase lg:text-[12px]">{labels.heading}</div>
      <ol className="mt-3 flex flex-col gap-3 text-[15px] leading-[1.45] text-ink">
        <li className="flex gap-3">
          <span className="flex size-6 flex-none items-center justify-center rounded-full bg-forest-800 text-[12px] font-semibold text-cream">
            1
          </span>
          <div className="min-w-0 flex-1">
            {labels.pay}
            <div className="mt-2 flex items-center justify-between gap-3 rounded-[3px] border border-line-strong bg-cream px-3 py-2.5">
              <div className="min-w-0">
                <div className="text-[12px] text-ink-soft">{payment.upiName} · UPI</div>
                <div className="font-serif text-[22px] leading-[1.15] tracking-[.02em] text-forest-950 tabular-nums">
                  {payment.upiNumber}
                </div>
              </div>
              <button
                type="button"
                onClick={copy}
                className="flex-none cursor-pointer rounded-[3px] border border-forest-800 px-3 py-1.5 text-[13px] font-semibold text-forest-800 hover:bg-forest-800 hover:text-cream"
              >
                <span aria-live="polite">{copied ? labels.copied : labels.copy}</span>
              </button>
            </div>
          </div>
        </li>
        <li className="flex gap-3">
          <span className="flex size-6 flex-none items-center justify-center rounded-full bg-forest-800 text-[12px] font-semibold text-cream">
            2
          </span>
          <span>
            {labels.send} <span className="font-semibold whitespace-nowrap">{whatsAppDisplay}</span>
          </span>
        </li>
        <li className="flex gap-3">
          <span className="flex size-6 flex-none items-center justify-center rounded-full bg-forest-800 text-[12px] font-semibold text-cream">
            3
          </span>
          <span>{labels.confirm}</span>
        </li>
      </ol>
    </div>
  )
}
