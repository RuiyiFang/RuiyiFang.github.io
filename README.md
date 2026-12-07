# Ruiyi Fang's Personal Academic Website

This is the source code for my personal academic website, showcasing my research, publications, and professional experience.

## 🌐 Live Website

Visit: https://ruiyifang.github.io

## 📁 Project Structure

```
ruiyifang.github.io/
│
├── index.html          # All page content
├── style.css           # Layout, typography and colours
├── script.js           # Menu, news folding, BibTeX toggle/copy, figure lightbox
├── README.md           # Project documentation
│
└── images/
    ├── profile.jpg                 # Profile photo
    ├── overview_<name>.png         # Overview figure of each selected paper
    └── London Section Chapter,CIS11.pdf
```

## 🚀 Deployment Instructions on GitHub Pages

### Step 1: Create GitHub Repository

1. Log in to your GitHub account
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. **Important**: Name the repository `[your-username].github.io`
   - For example: `ruiyifang.github.io`
5. Set it to **Public**
6. Don't initialize with README (we'll add our own files)
7. Click "Create repository"

### Step 2: Upload Website Files

#### Option A: Using GitHub Web Interface (Easiest)

1. Click "uploading an existing file" link on the empty repository page
2. Drag and drop all files:
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
3. Create folders and upload:
   - Create `images` folder and upload your profile photo (name it `profile.jpg`)
   - Create `cv` folder and upload your CV PDF
4. Write a commit message like "Initial website upload"
5. Click "Commit changes"

#### Option B: Using Git Command Line

1. Clone the repository:
   
   ```bash
   git clone https://github.com/[your-username]/[your-username].github.io.git
   cd [your-username].github.io
   ```

2. Add all files to the repository:
   
   ```bash
   # Copy all website files to this directory
   cp /path/to/your/files/* .
   ```

# Create necessary folders

mkdir images cv papers

# Add your profile photo

cp /path/to/profile.jpg images/

# Add your CV

cp /path/to/your-cv.pdf cv/Ruiyi_Fang_CV.pdf

```
3. Commit and push:
```bash
git add .
git commit -m "Initial website setup"
git push origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to "Pages" section (left sidebar)
4. Under "Source", select:
   - Branch: `main` (or `master`)
   - Folder: `/ (root)`
5. Click "Save"

### Step 4: Access Your Website

- Your website will be available at: `https://[your-username].github.io`
- It may take 5-10 minutes for the initial deployment
- Check the "Pages" section in Settings for deployment status

## 📝 Customization Guide

### Update Personal Information

1. **Profile Photo**: Replace `images/profile.jpg` with your photo (recommended: 400x400px square)

2. **Contact Info**: Edit lines in `index.html`:
   
   ```html
   <p><i class="fas fa-envelope"></i> your-email@university.edu</p>
   <p><i class="fas fa-phone"></i> Your phone number</p>
   ```

3. **Social Links**: Update URLs in `index.html`:
   
   ```html
   <a href="https://scholar.google.com/citations?user=YOUR_ID">
   <a href="https://github.com/your-username">
   <a href="https://www.linkedin.com/in/your-linkedin">
   ```

### Add New Publications

Each selected publication has an overview figure, a one-to-two sentence TL;DR and a
BibTeX entry. Put the figure in `images/overview_<name>.png` (a PNG about 1600px wide
works well). If the file does not exist yet, the thumbnail shows `data-acronym` as a
placeholder, so the figure appears as soon as the PNG is uploaded. Clicking a figure
opens it enlarged; the BibTeX button shows the entry with a Copy button.

Mark your own name with `<span class="me">`, equal contribution with `<sup>*</sup>`
and corresponding authorship with `<sup>&dagger;</sup>`. Each `id` (`pub-name`,
`bib-name`) must be unique.

```html
<li class="pub" id="pub-name">
    <a class="pub-thumb" href="images/overview_name.png" data-acronym="NAME" data-venue="Venue Year" aria-label="Enlarge the NAME overview figure">
        <img src="images/overview_name.png" alt="Overview of NAME" loading="lazy">
        <span class="pub-badge">Venue Year</span>
    </a>
    <div class="pub-info">
        <h3 class="pub-title"><a href="link-to-paper" target="_blank" rel="noopener">Paper Title</a></h3>
        <p class="pub-authors"><span class="me">Ruiyi Fang</span>, Co-author Names</p>
        <p class="pub-venue"><em>Full Venue Name (ABBR)</em>, Year <!-- optional: <span class="pub-highlight">Oral</span> --></p>
        <p class="pub-tldr"><span class="pub-tldr-label">TL;DR</span> One or two sentences on the idea.</p>
        <div class="pub-links">
            <a class="pub-btn" href="link-to-paper" target="_blank" rel="noopener">Paper</a>
            <a class="pub-btn" href="link-to-code" target="_blank" rel="noopener">Code</a>
            <button class="pub-btn bib-toggle" type="button" aria-expanded="false" aria-controls="bib-name">BibTeX</button>
        </div>
        <div class="bibtex" id="bib-name" hidden><pre><code>@inproceedings{key,
  title     = {Paper Title},
  author    = {Fang, Ruiyi and ...},
  booktitle = {...},
  year      = {2026}
}</code></pre></div>
    </div>
</li>
```

News items older than the first six are folded behind a "Show older news" button: add
`is-older` to their `<li class="news-item">`.

### Modify Color Scheme

Edit the CSS variables at the top of `style.css`:

```css
:root {
    --accent: #1d4e89;      /* links, venue badges */
    --accent-dark: #123862; /* link hover */
    --highlight: #a4262c;   /* "New" and "Oral" labels */
}
```

## 🔧 Maintenance

### Update Content

1. Make changes to your files locally
2. Commit and push to GitHub:
   
   ```bash
   git add .
   git commit -m "Update description"
   git push origin main
   ```
3. Changes will be live in a few minutes

**If you changed `style.css` or `script.js`**, also bump the version in `index.html`
(`style.css?v=YYYYMMDD` and `script.js?v=YYYYMMDD`). GitHub Pages lets browsers cache
files for about 10 minutes, so without a new version a visitor can get the new HTML
with the old CSS and see a broken layout. If a page looks broken right after an
update, a hard refresh (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows) also fixes it.

### Add Google Analytics (Optional)

Add before `</head>` in `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-GA-ID');
</script>
```

## 🎨 Features

- ✅ Responsive design (mobile-friendly)
- ✅ Sticky navigation that highlights the current section
- ✅ Selected publications with overview figures, TL;DRs and copyable BibTeX
- ✅ Collapsible news list
- ✅ Print-friendly layout
- ✅ SEO metadata (description, Open Graph, schema.org Person)
- ✅ Cross-browser compatible

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🤝 Contributing

Feel free to fork this repository and customize it for your own use!

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Font Awesome for icons
- Google Fonts for typography
- Academicons for academic icons

## 📧 Contact

For questions or suggestions, please contact:

- Email: rfang32@uwo.ca
- GitHub: [@ruiyifang](https://github.com/ruiyifang)

---

**Last Updated**: December 2026
