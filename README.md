# Rajesh Alonea - Portfolio Website

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-success)](https://rajeshalonea.github.io/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A stunning, modern portfolio website featuring parallax effects, smooth animations, SEO optimization, and LLM-friendly structured data.

## 🚀 Features

- **✨ Parallax Effects** - Multi-layer parallax scrolling with floating orbs
- **🎬 Smooth Animations** - GSAP-inspired scroll animations and transitions
- **📱 Fully Responsive** - Works perfectly on all devices
- **🔍 SEO Optimized** - Meta tags, Open Graph, Twitter Cards
- **🤖 LLM Optimized** - Comprehensive JSON-LD structured data
- **🎨 Custom Design System** - Tailwind CSS wrapper with custom utilities
- **🌙 Dark Theme** - Elegant dark mode with glassmorphism effects
- **♿ Accessible** - Semantic HTML and ARIA labels

## 🛠️ Tech Stack

- **HTML5** - Semantic structure
- **CSS3** - Custom properties, Flexbox, Grid
- **JavaScript (ES6+)** - Vanilla JS with modern features
- **Custom CSS Framework** - Tailwind-inspired utility classes

## 📁 Project Structure

```
Portfolio/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Custom CSS with Tailwind wrapper
├── js/
│   └── main.js         # JavaScript for animations
├── assets/
│   └── images/         # Image assets
├── Profile.pdf         # LinkedIn profile
└── README.md           # This file
```

## 🚀 Deployment to GitHub Pages

### Option 1: Using GitHub UI

1. Push the code to your GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/rajeshalonea/rajeshalonea.github.io.git
   git push -u origin main
   ```

2. Go to your repository on GitHub
3. Click on **Settings** > **Pages**
4. Under "Source", select **Deploy from a branch**
5. Select **main** branch and **/ (root)** folder
6. Click **Save**

Your site will be live at: `https://rajeshalonea.github.io/`

### Option 2: Quick Deploy

```bash
# Clone this repository (if not already done)
git clone https://github.com/rajeshalonea/rajeshalonea.github.io.git

# Navigate to the folder
cd rajeshalonea.github.io

# Make your changes, then push
git add .
git commit -m "Update portfolio"
git push origin main
```

## 🎨 Customization

### Colors

Edit the CSS custom properties in `css/styles.css`:

```css
:root {
  --primary: #6366f1;      /* Main accent color */
  --secondary: #8b5cf6;    /* Secondary accent */
  --accent: #06b6d4;       /* Tertiary accent */
  --dark-900: #0f172a;     /* Background */
}
```

### Content

Update your information in `index.html`:
- Edit the hero section with your name and title
- Update the about section with your bio
- Modify the experience timeline with your work history
- Add/remove skills in the skills section
- Update contact information

### JSON-LD Structured Data

The structured data in the `<head>` section helps search engines and LLMs understand your profile. Update:
- Personal information
- Work experience
- Education
- Skills and certifications

## 📈 SEO Features

- **Title Tags** - Descriptive, keyword-rich titles
- **Meta Description** - Compelling summary of your profile
- **Open Graph** - Beautiful social media previews
- **Twitter Cards** - Optimized Twitter sharing
- **JSON-LD Schema** - Rich snippets for search engines
- **Semantic HTML** - Proper heading hierarchy

## 🤖 LLM Optimization

The website includes comprehensive Schema.org structured data:

- **Person Schema** - Your professional identity
- **WorkExperience** - Job history with dates and descriptions
- **EducationalCredential** - Degrees and certifications
- **KnowsAbout** - Skills and technologies
- **Organization** - Employers with roles

This helps AI assistants like ChatGPT, Claude, and others accurately understand and represent your professional profile.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

MIT License - Feel free to use this template for your own portfolio!

## 👤 Author

**Rajesh Alonea**
- LinkedIn: [rajeshalonea](https://www.linkedin.com/in/rajeshalonea)
- Email: alonearajesh@gmail.com
- Website: [rajeshalonea.live](https://rajeshalonea.live)

---

Made with ❤️ by Rajesh Alonea
