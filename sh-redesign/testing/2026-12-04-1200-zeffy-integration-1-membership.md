# Manual test: Zeffy integration 1, linked to membership, with amount raised

- Branch: `feat/zeffy-integration_1` (rebuilt on `feat/zeffy-integration_3`), commit: see `git log -1` on that branch
- Preview URL: https://feat-zeffy-integration-1-sh-brief.klequis.workers.dev/#/donate (shows this version only after the branch is pushed and Cloudflare has built it)
- Zeffy campaign: "Stanislaus Humanists Membership" (no goal set in Zeffy)

1. Open the Donate section
    - Go to https://feat-zeffy-integration-1-sh-brief.klequis.workers.dev/#/donate
      - Expected: the page scrolls to the section headed **Donate**
      - Expected: within a few seconds, a line reads `$0 raised` (or whatever the membership campaign's total is in the Zeffy dashboard), with no progress bar, because the campaign has no goal
      - Expected: it does not say "Live totals are unavailable right now" (if it does, the Zeffy key isn't reaching this preview)
2. Follow the button
    - Click **Become a member on Zeffy**
      - Expected: a new tab opens on the Zeffy form "Stanislaus Humanists Membership", offering Individual Membership $24 and Family Membership $36
3. Scan the QR code
    - Scan the QR code above "Or scan with your phone's camera" with a phone
      - Expected: the phone opens the same "Stanislaus Humanists Membership" form
4. Use the header button
    - Scroll to the top, then click **Donate** on the right of the header
      - Expected: the page scrolls back to the **Donate** section
