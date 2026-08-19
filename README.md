# 🚀 Portfolio Website — React

Ek clean, modern, dark-theme portfolio website. Sirf ek file edit karke apna poora data update kar sakte ho.

---

## ⚡ Quick Start

```bash
# Dependencies install karo
npm install

# Development server start karo
npm start

# Production build banao (deployment ke liye)
npm run build
```

Browser mein open karo: `http://localhost:3000`

---

## ✏️ Apna Data Kaise Dalein?

**Sirf ek file edit karni hai:**

```
src/data/portfolioData.js
```

Is file mein yeh sab sections hain:

| Section | Variable | Kya change karna hai |
|---|---|---|
| Personal Info | `personalInfo` | Naam, email, phone, social links |
| About | `aboutMe` | Bio paragraph, highlights |
| Skills | `skills` | Technologies + expertise % |
| Projects | `projects` | Project title, description, links |
| Experience | `experience` | Companies, roles, work done |
| Education | `education` | Degree, college, grade |
| Certifications | `certifications` | Certificates list |

---

## 🖼️ Apni Photo Kaise Lagayein?

`portfolioData.js` mein `personalInfo.avatar` mein photo ka URL dalo:

```js
avatar: "https://your-photo-url.com/photo.jpg",
```

Ya apni photo `public/` folder mein rakh ke:
```js
avatar: "/my-photo.jpg",
```

---

## 🌐 Deploy Kaise Karein?

### Vercel (Recommended - Free)
1. [vercel.com](https://vercel.com) pe account banao
2. GitHub pe push karo
3. Vercel mein import karo — automatic deploy!

### Netlify (Free)
1. `npm run build` chalao
2. `build/` folder ko [netlify.com](https://netlify.com) pe drag & drop karo

---

## 📁 Folder Structure

```
portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      # Navigation bar
│   │   ├── Hero.jsx        # Main banner section
│   │   ├── About.jsx       # About me + education
│   │   ├── Skills.jsx      # Skills with progress bars
│   │   ├── Projects.jsx    # Project cards
│   │   ├── Experience.jsx  # Work timeline
│   │   └── Contact.jsx     # Contact form
│   ├── data/
│   │   └── portfolioData.js  ← SIRF YAHI FILE EDIT KARO
│   ├── App.js
│   ├── index.js
│   └── index.css
└── package.json
```

---

## 🎨 Colors Change Karna

`src/index.css` file mein `:root` section mein CSS variables hain:

```css
:root {
  --accent: #7c6af7;    /* Purple - main color */
  --accent2: #e056a0;   /* Pink - secondary */
  --accent3: #56e0c4;   /* Teal - highlights */
  --bg: #0a0a0f;        /* Background */
}
```

---

Made with ❤️ using React
