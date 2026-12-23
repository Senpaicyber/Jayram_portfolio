# Deployment and security

The main site can run on GitHub Pages. Pages serves static files and does not execute PHP. The homepage contact form opens the visitor's email application. Browser input limits are convenience checks only. No server-side rate limit applies to mailto links.

For a PHP deployment, configure CONTACT_SENDER with a verified sender address, enable PHP mail or replace it with an authenticated mail transport, and point the form at php/send-email.php. The optional endpoint limits accepted submissions to five per IP per ten minutes using locked temporary storage. Use a private writable temporary directory. For multiple instances, use a shared rate limiter at the hosting edge and configure trusted proxies correctly. Add CSRF protection if the deployment uses authenticated sessions. Configure HTTPS and HTTP security headers at the host. A meta CSP provides partial protection and cannot set frame-ancestors or HSTS. Inline scripts and styles remain allowed for compatibility with the existing theme.

For public deployments, review and update bundled vendor libraries against their current supported releases and test the theme after upgrades. The bundled light directory contains unused template examples.
