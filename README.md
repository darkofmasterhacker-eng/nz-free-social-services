# NZ Camera Access

**Developer:** Nawab Zada Hacker ☠️🦅  

**This Tool is only for education purpose please don't use wrong.**

Educational web tool that demonstrates browser media device APIs (camera front/back, video recording, microphone) and Geolocation API, with Firebase Realtime Database for storing demo captures and link generation.

## Features

1. **Camera Hack (demo)** — front & back camera stills via `getUserMedia`
2. **Video Hack (demo)** — short video recording with MediaRecorder
3. **Live Location Hack (demo)** — Geolocation + satellite map embed
4. **Mic Hack (demo)** — microphone recording

All features require explicit browser permission from the person opening the generated link. Use only on devices you own or have permission to test.

## Stack

- Vanilla HTML / CSS / JS (ES modules)
- Firebase Auth + Realtime Database
- Deploy: Vercel + GitHub

## Setup

1. Clone / upload this repo to GitHub.
2. In Firebase Console:
   - Enable **Authentication → Email/Password**
   - Enable **Realtime Database**
   - Paste the security rules from `database.rules.json`
3. Create your own admin user in Firebase Authentication (email/password).
4. Optional: set `ADMIN_EMAILS` array inside `admin-panel-x7k9m2p/index.html` to restrict admin panel.
5. Deploy to Vercel (import the GitHub repo). Root directory = project root.

## Hidden Admin Panel

Path is intentionally non-obvious:

```
/admin-panel-x7k9m2p/
```

Login with a Firebase Auth account you created. Do not publicize this path.

## Unlock Screen

First visit shows lock screen. User must open the three WhatsApp channel links, then press **Verify & Unlock**. After unlock, account signup/login is required.

## Target Page (Social Engineering Demo)

`target.html?id=LINK_ID&f=camera|video|location|mic`

Looks like a free social media boost page. After selecting a platform, the user is asked for the relevant permission. Captures are written to Firebase under the link owner's UID and to `admin/captures`.

## SEO

Index page includes meta title, description, keywords, Open Graph and Twitter cards oriented around educational media API / security awareness content.

## Legal / Ethics

This project is for **education and research only**. Unauthorized access to cameras, microphones, or location of other people is illegal. The developer and this repository take no responsibility for misuse.

---

Nawab Zada Hacker ☠️🦅  
NZ Camera Access
