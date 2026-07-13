# My Portfolio

A dynamic, modern portfolio website built with HTML, CSS, and JavaScript. Showcase your projects, skills, and connect with potential clients or employers.

## Features

✨ **Modern Design**
- Sleek dark theme with gradient accents
- Smooth animations and transitions
- Fully responsive layout

📱 **Responsive**
- Mobile-first design
- Works perfectly on all screen sizes
- Hamburger menu for mobile navigation

🎨 **Interactive Elements**
- Project filtering system
- Smooth scrolling navigation
- Contact form
- Project showcase with hover effects

🚀 **Performance**
- Optimized CSS and JavaScript
- Fast loading times
- No external dependencies (except Font Awesome icons)

## Sections

1. **Hero Section** - Eye-catching introduction with call-to-action buttons
2. **About** - Brief bio and key statistics
3. **Projects** - Showcase your work with filtering by category
4. **Skills** - Display technical skills organized by category
5. **Contact** - Contact form and social media links
6. **Navigation** - Fixed navigation bar with smooth scrolling

## File Structure

```
my-portfolio/
├── index.html      # Main HTML structure
├── styles.css      # All styling
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Customization

### Update Personal Information

Open `index.html` and update:
- Your name (replace "Yashwanth")
- Bio and description
- Social media links in the contact section
- Email address

### Add Your Projects

Edit the `projectsData` array in `script.js`:

```javascript
{
    id: 1,
    title: "Your Project Title",
    category: "web", // or 'mobile', 'tool'
    description: "Project description",
    tags: ["Tag1", "Tag2"],
    icon: "🎯",
    github: "https://github.com/yourprojects",
    demo: "https://your-project-demo.com"
}
```

### Customize Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #f093fb;
    /* Update these to your preferred colors */
}
```

### Update Skills

Modify the skills section in `index.html` to add your own technical skills.

## Getting Started

1. Clone this repository
2. Open `index.html` in your browser
3. Customize the content with your information
4. Deploy to GitHub Pages or any web hosting

## Deployment

### GitHub Pages

1. Push your code to GitHub
2. Go to Settings → Pages
3. Select main branch as source
4. Your site will be live at `https://yourusername.github.io/my-portfolio`

### Other Hosting

You can deploy to:
- Netlify
- Vercel
- Firebase Hosting
- Any web server

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Features to Implement

- [ ] Add dark/light theme toggle
- [ ] Add blog section
- [ ] Add testimonials section
- [ ] Implement backend for contact form
- [ ] Add project modal/detail view
- [ ] Add smooth page transitions
- [ ] Add animation on project cards
- [ ] Add PDF resume download

## License

This project is open source and available under the MIT License.

## Support

For issues or suggestions, please open an issue or contact me through the portfolio.

---

**Happy coding!** 🚀

Created with ❤️ by Yashwanth
