# Faris Abdusalam Portfolio

Create a polished, luxurious personal portfolio website in **English and Arabic**. Use a responsive single-page layout with Home, Projects, and Contact sections.

**Reference websites**
- Colors and UX reference: https://www.product.inc/
- Creative design inspiration: https://www.eemonroy.com/about

Study the first reference for its colors, navigation, spacing, and user experience. Use the second for creative layout ideas and visual details. Combine these influences into an original portfolio without copying their text, branding, or images.

**Visual direction**
- Use dark, sophisticated colors based on the first reference, with restrained accent colors and clear text contrast.
- Create a luxurious feel through excellent typography, generous spacing, refined borders, and subtle hover effects.
- Include smooth scrolling and tasteful entrance animations. Respect reduced-motion preferences.
- Avoid clutter, excessive glow effects, and distracting animation.
- Make the website feel carefully designed on desktop, tablet, and mobile.

**English and Arabic — essential requirement**
The language switch must preserve the design’s quality in both languages. Arabic must feel intentionally designed rather than automatically flipped.

- Start in English and provide a clearly visible language toggle labeled “العربية” in English mode and “English” in Arabic mode.
- Keep the toggle in a consistent, accessible location with enough space for both labels.
- Translate all visible interface text, including navigation, buttons, project descriptions, form labels, validation messages, and footer text.
- Set the document language and direction correctly: English uses LTR; Arabic uses RTL.
- Use CSS logical properties for spacing and alignment instead of relying on fixed left/right values.
- Mirror directional navigation elements where appropriate. Preserve the correct orientation of logos, images, and non-directional icons.
- Keep email addresses, phone numbers, URLs, and technical names readable in LTR within Arabic layouts.
- Choose complementary English and Arabic fonts with a similarly premium appearance. Adjust font sizes and line heights for each language.
- Allow for different text lengths without clipping, overlapping, broken buttons, or horizontal scrolling. Avoid fixed-height text containers.
- Preserve the current section and remember the selected language when switching.
- Make language changes immediate without a full page reload.
- Test every section and the mobile navigation in both languages.

**1. Home**
- Introduce me using my name: Faris Abdusalam.
- Include my professional title: Front-End Developer.
- Add a short introduction based on: Junior Front-End Developer with 1 year of experience skilled in WebFlow, HTML5, CSS3 and JavaScript. Passionate about building modern web applications and improving my designing and development skills. 
- Include a strong headline and two primary calls to action: “View My Projects” and “Download My CV.”
- Add a tasteful visual composition that supports the luxury style without distracting from the introduction.

**2. Projects**
- Display projects in elegant, responsive cards with an image, title, short description, key features, and technologies used.
- Provide “View Website” and “View Code” buttons when the relevant links exist.
- Use these project details: [INSERT YOUR PROJECTS, DESCRIPTIONS, IMAGES, AND LINKS].
- If content is missing, use clearly identified placeholders that are easy to replace. Do not invent achievements, clients, or project results.

**3. Contact**
- Include a concise invitation to get in touch.
- Display my email, LinkedIn, and GitHub using these details: [INSERT CONTACT LINKS].
- Make email and social links functional.
- If you include a contact form, do not show a success message unless a real submission succeeds. Clearly identify any required delivery-service setup.

**CV download**
- Add a prominent “Download My CV” button in the Home section and another in the Contact section.
- In Arabic, label it “تحميل السيرة الذاتية”.
- Connect both buttons to my supplied PDF: [ATTACH CV / INSERT PDF PATH].
- Use a descriptive download filename. If the CV is missing, make the required file location clear instead of creating a broken link.
- Use the same CV in both languages unless I provide separate English and Arabic PDFs.

**Navigation and implementation**
- Use a refined sticky navigation bar with section links, an active-section indicator, and the language toggle.
- Ensure the mobile menu works naturally in both LTR and RTL.
- Use semantic HTML, accessible labels, visible keyboard focus, and appropriate image alt text.
- Organize translations centrally and keep personal information, project details, links, and the CV path easy to update.
- Optimize images and animations for fast loading.
- Add appropriate page titles and descriptions in both languages.

Before finishing, verify that navigation, external links, CV downloads, language switching, and mobile layouts work correctly. Check English and Arabic at mobile, tablet, and desktop widths, paying particular attention to text wrapping, alignment, and the language toggle.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d9249e75-a7ff-4adc-b4b5-aad8aa1047e3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
