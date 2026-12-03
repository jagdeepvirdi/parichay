# Parichay: Play Store listing copy

App name (30 max): `Parichay: Contact Exchange`

## Short description (80 max)

```
Swap contacts with a QR scan. No account, no server, works offline.
```

## Full description (4000 max)

```
Meet someone. Scan. Done.

Parichay is a private way to exchange contact details face to face. Build your card once, pick what to share for this person, and show a QR code. They scan it and you're saved in their phone, sorted into a group. No account, no sign-up, no server in between.

BUILD YOUR CARD ONCE
Add your name, title, company, email, phone numbers and social links. Split them into Professional and Personal, or make your own sections such as "Kitchen" or "Side project". Add several Instagram, LinkedIn or website links if you need them.

SHARE ONLY WHAT YOU MEAN TO
Choose a preset for each person: Professional, Personal, Everything, or Digital only (email and social links, no phone numbers). Each section you create gets its own preset. One switch turns phone numbers off everywhere, even for "Everything". Your profile photo stays on your device and is never put in the QR code.

SCAN AND KEEP
Point your camera at someone's Parichay QR code. Drop them into a group like "Design Summit" or "College friends", add a note, and keep them. Search your network by name, company or group.

SAVE TO YOUR PHONE'S CONTACTS
Any contact exports as a standard .vcf file. Your phone's own "Add to Contacts" screen finishes the job, so you stay in control of what goes into your address book.

NO SERVER. REALLY.
• No account and no login.
• Works in airplane mode, for both people. The QR code is drawn and read on your phone.
• Your card and contacts are stored only on this device and are never uploaded.
• No ads, no analytics, no tracking.
• The camera is used only to scan QR codes. Video is not recorded or sent anywhere.

BACK UP YOUR DATA
Because nothing is synced, your data lives on one phone. Save a backup file from Settings and restore it after switching phones or clearing app data.

Parichay is free and made by one developer. The source code is on GitHub.
```

## Release notes (500 max), v1.0.0

```
First release. Build your card, share it as a QR code, scan other people's cards, organise contacts into groups, export to your phone's contacts, and back up or restore your data. Works fully offline.
```

## Play Console answers

| Section | Answer |
|---|---|
| Category | Tools (or Productivity) |
| App or game | App |
| Free or paid | Free |
| Contains ads | No |
| Contact email | (needs your public email) |
| Privacy policy URL | https://parichay.jagdeepsinghvirdi.com/privacy.html |
| Target audience | 18 and over |
| Appeals to children | No |

### Data safety

| Question | Answer |
|---|---|
| Does the app collect or share any of the required user data types? | No |
| Is all user data encrypted in transit? | Not applicable: the app sends no data off the device |
| Can users request data deletion? | Not applicable: data never leaves the device. Users can delete contacts in the app or clear app data |

Reasoning for "No": contact details, the profile photo and camera frames are processed on the device only. The app makes no network calls and has no analytics or ads SDK. If Play asks about Contacts permission: the app does not request it, and it exports a .vcf through the browser download instead.

### Permissions declared

None of its own. Checked with `aapt2 dump permissions` on the built APK: the only entry is Android's internal `DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`. The app runs as a Trusted Web Activity inside Chrome, so Chrome shows the camera prompt when the user opens the scanner. It is used only to scan QR codes. No contacts, storage, location, or network-state permissions.

### Content rating questionnaire (IARC)

Answer "No" to all of: violence, sexual content, profanity, controlled substances, gambling, user-generated content shared with other users, location sharing, and purchases. Expected rating: Everyone / 3+.

### Other declarations

| Item | Answer |
|---|---|
| Government app | No |
| Financial features | None |
| Health features | None |
| News app | No |
| Advertising ID | Not used |
