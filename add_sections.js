const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// HTML Blocks
const trustedBy = `
        <!-- Trusted By Section -->
        <section class="trusted-by" style="padding: 3rem 0; border-bottom: 1px solid var(--border-color); background: var(--surface-color); overflow: hidden;">
            <div class="container" style="text-align: center; margin-bottom: 2rem;">
                <p style="color: var(--text-secondary); font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.1em; font-weight: 600;">Trusted by innovative companies</p>
            </div>
            <div class="marquee-container" style="display: flex; gap: 4rem; overflow: hidden; width: 100%; white-space: nowrap; position: relative;">
                <div class="marquee-track" style="display: flex; gap: 4rem; align-items: center; animation: marquee 25s linear infinite; width: max-content;">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" style="height: 30px; opacity: 0.6; filter: grayscale(100%);" alt="Amazon">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" style="height: 30px; opacity: 0.6; filter: grayscale(100%);" alt="Google">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" style="height: 30px; opacity: 0.6; filter: grayscale(100%);" alt="Microsoft">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b9/Slack_Technologies_Logo.svg" style="height: 30px; opacity: 0.6; filter: grayscale(100%);" alt="Slack">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" style="height: 30px; opacity: 0.6; filter: grayscale(100%);" alt="Netflix">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" style="height: 30px; opacity: 0.6; filter: grayscale(100%);" alt="Amazon">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" style="height: 30px; opacity: 0.6; filter: grayscale(100%);" alt="Google">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" style="height: 30px; opacity: 0.6; filter: grayscale(100%);" alt="Microsoft">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b9/Slack_Technologies_Logo.svg" style="height: 30px; opacity: 0.6; filter: grayscale(100%);" alt="Slack">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" style="height: 30px; opacity: 0.6; filter: grayscale(100%);" alt="Netflix">
                </div>
            </div>
        </section>

`;

const techStack = `
        <!-- Tech Stack Section -->
        <section class="tech-stack" style="padding: 4rem 0; background: var(--surface-light); overflow: hidden; border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color);">
            <div class="container" style="text-align: center; margin-bottom: 2.5rem;">
                <h3 style="font-family: var(--font-display); font-size: 1.5rem; color: var(--text-primary);">Technologies We Master</h3>
            </div>
            <div class="marquee-container" style="display: flex; gap: 4rem; overflow: hidden; width: 100%; white-space: nowrap; position: relative;">
                <div class="marquee-track tech-track" style="display: flex; gap: 4rem; align-items: center; animation: marquee-reverse 30s linear infinite; width: max-content;">
                    <i class="fab fa-react" style="font-size: 3.5rem; color: #61DAFB;"></i>
                    <i class="fab fa-node-js" style="font-size: 3.5rem; color: #339933;"></i>
                    <i class="fab fa-html5" style="font-size: 3.5rem; color: #E34F26;"></i>
                    <i class="fab fa-css3-alt" style="font-size: 3.5rem; color: #1572B6;"></i>
                    <i class="fab fa-js" style="font-size: 3.5rem; color: #F7DF1E;"></i>
                    <i class="fab fa-wordpress" style="font-size: 3.5rem; color: #21759B;"></i>
                    <i class="fab fa-figma" style="font-size: 3.5rem; color: #F24E1E;"></i>
                    <i class="fab fa-aws" style="font-size: 3.5rem; color: #FF9900;"></i>
                    <i class="fab fa-python" style="font-size: 3.5rem; color: #3776AB;"></i>
                    <i class="fab fa-react" style="font-size: 3.5rem; color: #61DAFB;"></i>
                    <i class="fab fa-node-js" style="font-size: 3.5rem; color: #339933;"></i>
                    <i class="fab fa-html5" style="font-size: 3.5rem; color: #E34F26;"></i>
                    <i class="fab fa-css3-alt" style="font-size: 3.5rem; color: #1572B6;"></i>
                    <i class="fab fa-js" style="font-size: 3.5rem; color: #F7DF1E;"></i>
                    <i class="fab fa-wordpress" style="font-size: 3.5rem; color: #21759B;"></i>
                    <i class="fab fa-figma" style="font-size: 3.5rem; color: #F24E1E;"></i>
                    <i class="fab fa-aws" style="font-size: 3.5rem; color: #FF9900;"></i>
                    <i class="fab fa-python" style="font-size: 3.5rem; color: #3776AB;"></i>
                </div>
            </div>
        </section>

`;

const team = `
        <!-- Team Section -->
        <section id="team" class="section-padding" style="background: var(--surface-color);">
            <div class="container">
                <h2 class="section-title fade-up">Meet the <span class="text-gradient">Founders</span></h2>
                <p class="section-subtitle fade-up delay-1">The passionate minds behind CodeNex Studio.</p>
                
                <div style="display: flex; gap: 3rem; justify-content: center; flex-wrap: wrap; margin-top: 3rem;">
                    <!-- Team 1: Omkar Patel -->
                    <div class="team-card fade-up" style="background: var(--surface-light); padding: 3rem 2rem; border-radius: 1.5rem; text-align: center; border: 1px solid var(--border-color); flex: 1; min-width: 300px; max-width: 350px;">
                        <img src="https://omkarpatel.netlify.app/assets/img/profile.jpeg" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; margin-bottom: 1.5rem; border: 4px solid var(--accent-primary);" onerror="this.src='https://ui-avatars.com/api/?name=Omkar+Patel&background=3da9d8&color=fff'">
                        <h3 style="font-size: 1.5rem; color: var(--text-primary); margin-bottom: 0.5rem; font-family: var(--font-display);">Omkar Patel</h3>
                        <p style="color: var(--accent-primary); font-weight: 600; margin-bottom: 1.5rem;">Co-Founder & Developer</p>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">Specializing in modern web technologies and building scalable architectures.</p>
                        <div style="display: flex; justify-content: center; gap: 1rem;">
                            <a href="#" style="color: var(--text-secondary); font-size: 1.25rem;"><i class="fab fa-linkedin"></i></a>
                            <a href="#" style="color: var(--text-secondary); font-size: 1.25rem;"><i class="fab fa-github"></i></a>
                        </div>
                    </div>
                    
                    <!-- Team 2: Daksh Chauhan -->
                    <div class="team-card fade-up delay-1" style="background: var(--surface-light); padding: 3rem 2rem; border-radius: 1.5rem; text-align: center; border: 1px solid var(--border-color); flex: 1; min-width: 300px; max-width: 350px;">
                        <img src="https://daksh0.netlify.app/assets/images/user-1.jpg" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; margin-bottom: 1.5rem; border: 4px solid var(--accent-primary);" onerror="this.src='https://ui-avatars.com/api/?name=Daksh+Chauhan&background=3da9d8&color=fff'">
                        <h3 style="font-size: 1.5rem; color: var(--text-primary); margin-bottom: 0.5rem; font-family: var(--font-display);">Daksh Chauhan</h3>
                        <p style="color: var(--accent-primary); font-weight: 600; margin-bottom: 1.5rem;">Co-Founder & UI/UX Designer</p>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">Crafting beautiful, user-centric interfaces that engage and convert visitors.</p>
                        <div style="display: flex; justify-content: center; gap: 1rem;">
                            <a href="#" style="color: var(--text-secondary); font-size: 1.25rem;"><i class="fab fa-linkedin"></i></a>
                            <a href="#" style="color: var(--text-secondary); font-size: 1.25rem;"><i class="fab fa-github"></i></a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

`;

const faq = `
        <!-- FAQ Section -->
        <section id="faq" class="section-padding" style="background: var(--bg-color);">
            <div class="container">
                <h2 class="section-title fade-up">Frequently Asked <span class="text-gradient">Questions</span></h2>
                <p class="section-subtitle fade-up delay-1">Everything you need to know about our services and process.</p>
                
                <div style="max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; gap: 1rem;" class="fade-up delay-2">
                    <details style="background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 1rem; padding: 1.5rem; cursor: pointer;">
                        <summary style="font-size: 1.15rem; font-weight: 600; font-family: var(--font-display); color: var(--text-primary); outline: none;">How long does it take to build a website?</summary>
                        <p style="color: var(--text-secondary); margin-top: 1rem; line-height: 1.6;">A standard business website typically takes 2-4 weeks to design, develop, and launch. E-commerce platforms or custom applications may take 6-12 weeks depending on the complexity of features required.</p>
                    </details>
                    
                    <details style="background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 1rem; padding: 1.5rem; cursor: pointer;">
                        <summary style="font-size: 1.15rem; font-weight: 600; font-family: var(--font-display); color: var(--text-primary); outline: none;">Do you provide hosting and domain names?</summary>
                        <p style="color: var(--text-secondary); margin-top: 1rem; line-height: 1.6;">Yes! We provide complete end-to-end solutions. We can help you register a domain name and we offer high-performance, secure hosting for all the websites we build.</p>
                    </details>
                    
                    <details style="background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 1rem; padding: 1.5rem; cursor: pointer;">
                        <summary style="font-size: 1.15rem; font-weight: 600; font-family: var(--font-display); color: var(--text-primary); outline: none;">Will my website be mobile-friendly and SEO optimized?</summary>
                        <p style="color: var(--text-secondary); margin-top: 1rem; line-height: 1.6;">Absolutely. Every website we build is 100% responsive (looks perfect on all devices) and follows the latest technical SEO best practices to ensure Google can easily index and rank your site.</p>
                    </details>
                    
                    <details style="background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 1rem; padding: 1.5rem; cursor: pointer;">
                        <summary style="font-size: 1.15rem; font-weight: 600; font-family: var(--font-display); color: var(--text-primary); outline: none;">Do you offer support after the website goes live?</summary>
                        <p style="color: var(--text-secondary); margin-top: 1rem; line-height: 1.6;">Yes, we offer ongoing maintenance and support packages to keep your website secure, updated, and running at peak performance even after launch.</p>
                    </details>
                </div>
            </div>
        </section>

`;

const cta = `
        <!-- CTA Banner -->
        <section style="padding: 6rem 0; background: var(--gradient-accent); text-align: center; position: relative; overflow: hidden;">
            <div class="container" style="position: relative; z-index: 2;">
                <h2 style="font-size: 3rem; font-family: var(--font-display); color: white; font-weight: 800; margin-bottom: 1.5rem;">Ready to transform your digital presence?</h2>
                <p style="color: rgba(255,255,255,0.9); font-size: 1.25rem; max-width: 600px; margin: 0 auto 2.5rem auto;">Join dozens of successful businesses that have scaled using our premium digital solutions.</p>
                <a href="#contact" class="btn" style="background: white; color: var(--accent-primary); padding: 1.25rem 3rem; font-size: 1.125rem; border-radius: 9999px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; box-shadow: 0 10px 25px rgba(0,0,0,0.1); border: none;">Start Your Project Now</a>
            </div>
            <!-- Decorative circles -->
            <div style="position: absolute; top: -50px; left: -50px; width: 200px; height: 200px; border-radius: 50%; background: rgba(255,255,255,0.1);"></div>
            <div style="position: absolute; bottom: -100px; right: -50px; width: 300px; height: 300px; border-radius: 50%; background: rgba(255,255,255,0.1);"></div>
        </section>

`;

const keyframes = `
        @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
        }
`;

// Replacements
if (!html.includes('trusted-by')) {
    html = html.replace('<!-- 2. Services Section -->', trustedBy + '<!-- 2. Services Section -->');
}
if (!html.includes('tech-stack')) {
    html = html.replace('<!-- 3. Portfolio Section -->', techStack + '<!-- 3. Portfolio Section -->');
}
if (!html.includes('id="team"')) {
    html = html.replace('<!-- 7. Contact Section -->', team + faq + '<!-- 7. Contact Section -->');
}
if (!html.includes('CTA Banner')) {
    html = html.replace('</main>', cta + '</main>');
}
if (!html.includes('@keyframes marquee')) {
    html = html.replace('@keyframes pulse {', keyframes + '\n        @keyframes pulse {');
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully added all 5 sections!');
