const fs = require('fs');
let css = fs.readFileSync('index.html', 'utf8');

// Replace rgba(255,255,255,...) with rgba(0,0,0,...) for backgrounds and borders (excluding variable definitions if any)
css = css.replace(/rgba\(\s*255\s*,\s*255\s*,\s*255\s*,\s*(0\.\d+)\s*\)/g, 'rgba(0, 0, 0, $1)');

// But revert --surface-glass which should be white
css = css.replace(/--surface-glass:\s*rgba\(0,\s*0,\s*0,\s*0\.85\);/, '--surface-glass: rgba(255, 255, 255, 0.85);');

// Change footer background
css = css.replace(/footer\s*\{\s*border-top[^}]*background:\s*#000000;/s, 'footer {\n            border-top: 1px solid var(--border-color);\n            padding: 5rem 0 2rem 0;\n            background: var(--surface-color);');

// Change logo color
css = css.replace(/(\.logo\s*\{[^}]*)color:\s*white;/s, '$1color: var(--text-primary);');

// Change nav links hover
css = css.replace(/(\.nav-links\s*a:hover,\s*\.nav-links\s*a\.active\s*\{[^}]*)color:\s*white;/s, '$1color: var(--accent-primary);');

// Change mobile menu btn
css = css.replace(/(\.mobile-menu-btn\s*\{[^}]*)color:\s*white;/s, '$1color: var(--text-primary);');

// stat item h3
css = css.replace(/(\.stat-item\s*h3\s*\{[^}]*)color:\s*white;/s, '$1color: var(--text-primary);');

// contact p
css = css.replace(/(\.contact-text\s*p\s*\{[^}]*)color:\s*white;/s, '$1color: var(--text-primary);');

// form control
css = css.replace(/(\.form-control\s*\{[^}]*)color:\s*white;/s, '$1color: var(--text-primary);');

// form control select arrow color change
css = css.replace(/stroke='white'/g, "stroke='%230f172a'");

// faq question
css = css.replace(/(\.faq-question\s*\{[^}]*)color:\s*white;/s, '$1color: var(--text-primary);');

// blog link
css = css.replace(/(\.blog-link\s*\{[^}]*)color:\s*white;/s, '$1color: var(--accent-primary);');

// footer title
css = css.replace(/(\.footer-title\s*\{[^}]*)color:\s*white;/s, '$1color: var(--text-primary);');

// btn-secondary
css = css.replace(/(\.btn-secondary\s*\{[^}]*)color:\s*white;/s, '$1color: var(--text-primary);');

fs.writeFileSync('index.html', css);
console.log("Replaced successfully!");
