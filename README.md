# 📘 SRS Generator — Software Requirements Specification Generator

![License](https://img.shields.io/badge/license-MIT-blue.svg) ![Built With React](https://img.shields.io/badge/built%20with-React-61DAFB.svg) ![Status](https://img.shields.io/badge/status-Prototype-yellow)

Welcome to **SRS Generator** — a lightweight, interactive utility that helps you craft clean, structured Software Requirements Specification (SRS) documents quickly and easily. Perfect for teams, students, and project managers who want to generate a comprehensive SRS template with just a few clicks. ✨

---

## 🔎 Highlights
- Generate an SRS document instantly from an interactive UI.
- Add/remove Functional Requirements (FRs) and Non-Functional Requirements (NFRs).
- Preview a set of suggested test cases and system sections.
- Export the generated SRS text as a downloadable document.
- Clean UI with accessibility & responsive layout.

---

## 🛠️ Built With
- React (Hooks)
- Tailwind CSS (or similar utility-driven CSS)
- Lucide Icons

---

## 🚀 Quick Start
Follow the below steps for development and local testing.

Prerequisites:

Clone the repo and run locally:
```powershell
git clone <your-repo-url>
cd SRSGenerator
```

Static preview (simple):
 
 Dark Mode
 - Use the dark mode toggle button in the top-right of the app to switch between light and dark themes. Your preference is saved in your browser (localStorage).
- Open `index.html` in your browser directly to preview the demo.

Local server (recommended):
```powershell
# option 1: use Python's simple HTTP server
python -m http.server 3000; # then open http://localhost:3000/index.html

# option 2: use a small static server (Node.js)
npx serve . -l 3000; # then open http://localhost:3000/index.html
```

Open your browser at `http://localhost:3000` (or the URL printed by dev server) to view the interactive SRS Generator UI.
 
Template file
You can edit the core SRS template in `srs_template.txt`. The generator loads this template at runtime and replaces the following placeholders:
	- `{{SYSTEM_TITLE}}` — system name
	- `{{FUNCTIONAL_REQUIREMENTS}}` — list of functional requirements (FR1, FR2, ...)
	- `{{NON_FUNCTIONAL_REQUIREMENTS}}` — list of NFRs
	- `{{TEST_CASES}}` — generated test cases


> Tip: If your project uses Vite/CRA, you may need to run `npm start` or `npm run dev` depending on the project configuration.

---

## 🧩 Features
- System title and chapter-based SRS content generation
- Pre-filled functional and non-functional requirements with the option to customize
- Test case templates ready for verification & validation tasks
- Downloadable SRS text file for quick portability
- Copy-to-clipboard or export as PDF (manual formatting recommended)

---

## 📌 How to Use
1. Type a unique System Title or leave the default (Student Management System).
2. Add or remove functional requirements (FRs) and non-functional requirements (NFRs).
3. Check the test cases & other sections for completeness.
4. Click the `Generate SRS Document` button to download the plain text SRS.
5. Copy the text to your favorite word processor (Word/Google Docs) and add diagrams for a full SRS PDF.

---

## 🔧 Customization & Extensions
- Add diagram export (SVG/PNG) or PDF generation.
- Export to DOCX/Markdown with a structured template.
- Add authentication and multiple SRS templates for different domains (e.g., Banking, Healthcare, Education).

---

## 🧪 Testing
You can test UI by adding/removing FRs and NFRs and then validating the correctness of the SRS text output.

Suggested tests:
- Test the login flow and role-based access for Admin vs Viewer (if implemented).
- Validate SRS formatting with sample long text fields.

---

## 📁 Project Structure
```
SRSGenerator/
├─ src/
│  ├─ components/
│  └─ App.jsx (or index.js)
├─ public/
│  └─ index.html
├─ README.md
└─ LICENSE
```

---

## 🤝 Contribution
Contributions are welcome! Here's how you can help:
1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Commit your changes: `git commit -m 'Add feature'`.
4. Push and open a Pull Request.

Please follow the **GitHub flow**, include clear descriptions, and add tests for new features.

---

## ⚖️ License
This project is released under the MIT License — see the `LICENSE` file for details.

---

## 📬 Feedback & Contact
If you have suggestions, improvements, or run into issues — please open an issue or PR. For quick questions, add your contact details or your GitHub username in the README or on your GitHub profile.

---

Made with ❤️ by contributors.

---

If you'd like a different license, icon set, or badges, let me know — I can tailor the README and LICENSE accordingly. 💡
