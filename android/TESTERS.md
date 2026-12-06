# Testing Parichay (Android)

Parichay is a contact-exchange app. You share a QR code and the other person scans it. It stores everything on your phone and needs no account.

## Install

1. Send the maintainer the email of the Google account you use on your phone's Play Store. It has to be added to the tester list first.
2. Once it is confirmed, open the opt-in link **on your phone**: `<opt-in link from Play Console>`
3. Tap **Become a tester** (or **Accept invite**), then tap the **Download it on Google Play** link.
4. Install the app. If Play says it is unavailable, wait a few minutes and try again. A new tester can take a while to get access.

## Please try

1. Open the app and fill in **My card**: name, phone, email and so on.
2. Go to **Share**, pick a preset (Professional, Personal or Everything) and show the QR.
3. Scan a friend's QR from **Scan**. Allow camera access when asked. Put the card in a group.
4. Open a contact in **Network** and tap the option that saves it to your phone contacts. Check that the contact lands in your phone's Contacts app.
5. In **Settings**, try **Backup**, then **Restore**.
6. Turn on airplane mode and reopen the app. It should still work.
7. Press the phone's **Back** button on different screens. It shouldn't close the app unexpectedly.

## Report

Tell the maintainer about anything that crashes, looks wrong or confuses you. Include your phone model and Android version, plus a screenshot if you can.

## Notes

- Android only. The app uses Chrome in the background, so Chrome must be installed and up to date.
- Your data stays on your phone. If you uninstall the app or clear Chrome's data, it is lost, so make a backup first.
- Stay opted in and keep the app installed for the whole test period. Google requires this for the closed test.

---

## For the maintainer

- The opt-in link is in Play Console under Testing, then the track, then Testers, under "How testers join your test". Replace the placeholder above before sharing.
- Testers must be on the tester list of the track the release is on. Code 3 is on **Internal testing** (up to 100 testers).
- The 12 testers for 14 days that a new personal account needs before applying for production requires a **Closed testing** release. Create one, add the testers there, and send them that track's link instead.
- Testers do not need to turn on Internal app sharing. That is a separate Play feature for one-off build links and is not part of this opt-in flow.
