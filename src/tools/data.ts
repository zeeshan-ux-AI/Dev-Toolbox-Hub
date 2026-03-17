export interface ToolFaq {
  q: string;
  a: string;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  category: string;
  keywords: string[];
  slug: string;
  faqs: ToolFaq[];
  howToSteps: string[];
}

export const TOOLS: Tool[] = [
  // ── Code Tools ──────────────────────────────────────────────────────────────
  {
    id: "html-minifier",
    name: "HTML Minifier",
    description: "Minify HTML code by removing comments, extra whitespace, and blank lines to reduce file size.",
    longDescription: "Our free online HTML Minifier removes unnecessary whitespace, HTML comments, blank lines, and redundant attributes from your HTML code instantly. Minifying HTML reduces file size by up to 30%, resulting in faster page load times, better Core Web Vitals scores, and improved SEO rankings. No installation required — paste your HTML and get minified output in seconds.",
    category: "Code",
    keywords: ["html minifier", "minify html online", "html compressor", "html optimizer", "reduce html size", "html whitespace remover", "compress html code", "html minification tool", "online html minifier free"],
    slug: "html-minifier",
    howToSteps: [
      "Paste your HTML code into the input textarea on the left.",
      "Click the 'Minify HTML' button to process your code.",
      "Copy the minified HTML output from the right panel.",
      "Paste the minified code into your project to reduce file size."
    ],
    faqs: [
      { q: "What does an HTML minifier do?", a: "An HTML minifier removes all unnecessary characters from HTML code — including whitespace, line breaks, and comments — without changing how the page works. This reduces file size and improves page load speed." },
      { q: "Is it safe to minify HTML code?", a: "Yes, minifying HTML is completely safe. The minifier only removes characters that have no effect on the rendered output, such as extra spaces and comments. The page will look and function exactly the same." },
      { q: "How much can HTML minification reduce file size?", a: "HTML minification typically reduces file size by 10–30% depending on how much whitespace and comments exist in the original code. For large HTML files with many comments, savings can be even higher." }
    ]
  },
  {
    id: "css-minifier",
    name: "CSS Minifier",
    description: "Minify and compress CSS stylesheets online. Remove whitespace, comments and unnecessary characters.",
    longDescription: "Our CSS Minifier compresses your stylesheets by removing whitespace, comments, redundant semicolons, and unnecessary characters without changing any styles. Smaller CSS files load faster, improve your website's performance score, and reduce bandwidth costs. Works with all CSS including CSS3, Flexbox, Grid, and custom properties.",
    category: "Code",
    keywords: ["css minifier", "minify css online", "css compressor", "compress css", "css optimizer", "reduce css size", "minify stylesheet", "css whitespace remover", "online css minifier free"],
    slug: "css-minifier",
    howToSteps: [
      "Paste your CSS stylesheet into the input field.",
      "Click 'Minify CSS' to compress the stylesheet.",
      "Copy the minified CSS from the output area.",
      "Replace your original CSS file with the minified version."
    ],
    faqs: [
      { q: "Does minifying CSS break my styles?", a: "No. CSS minification only removes characters that are invisible to the browser, like spaces, tabs, and comments. All your rules, selectors, and property values remain intact." },
      { q: "Can I minify CSS with media queries?", a: "Yes, our CSS minifier fully supports media queries, CSS variables, pseudo-classes, keyframes, and all modern CSS3 features." },
      { q: "Why should I minify CSS?", a: "Minified CSS loads faster, which improves page speed scores (like Google PageSpeed Insights), reduces server bandwidth usage, and contributes to better SEO rankings." }
    ]
  },
  {
    id: "js-minifier",
    name: "JavaScript Minifier",
    description: "Minify and compress JavaScript code online. Remove comments and whitespace to reduce JS file size.",
    longDescription: "Our JavaScript Minifier instantly compresses JS code by removing comments, whitespace, and shortening variable names where possible. Smaller JavaScript bundles result in faster page loads, lower Time to Interactive (TTI), and improved Lighthouse scores. Perfect for production deployments without a build pipeline.",
    category: "Code",
    keywords: ["javascript minifier", "js minifier", "minify javascript online", "compress js", "js compressor", "reduce js file size", "minify js code", "online js minifier free", "javascript optimizer"],
    slug: "js-minifier",
    howToSteps: [
      "Paste your JavaScript code into the input area.",
      "Click the 'Minify JS' button.",
      "Copy the compressed JavaScript from the output.",
      "Use the minified JS in your production environment."
    ],
    faqs: [
      { q: "Will minifying JavaScript break my code?", a: "Minification only removes whitespace and comments. It does not change the logic of your code, so it should not break anything. Always test the minified output before deploying." },
      { q: "What is the difference between minification and obfuscation?", a: "Minification removes whitespace and comments to reduce file size. Obfuscation renames variables and restructures code to make it unreadable. Minification is for performance; obfuscation is for code protection." },
      { q: "How much does JS minification improve performance?", a: "JavaScript minification can reduce file size by 20–50%, which directly reduces download time and improves Time to Interactive (TTI) — a key metric for user experience and SEO." }
    ]
  },
  {
    id: "json-formatter",
    name: "JSON Formatter",
    description: "Format, beautify and validate JSON data online. Pretty print JSON with proper indentation.",
    longDescription: "Our JSON Formatter and Validator instantly beautifies minified JSON into a human-readable, properly indented format. It also validates your JSON and highlights syntax errors so you can fix them quickly. Use it for debugging API responses, reading configuration files, or sharing clean JSON with your team.",
    category: "Code",
    keywords: ["json formatter", "json beautifier", "format json online", "json validator", "pretty print json", "json pretty printer", "json parser online", "json viewer", "validate json online free"],
    slug: "json-formatter",
    howToSteps: [
      "Paste your raw or minified JSON into the input field.",
      "Click 'Format JSON' to beautify and validate.",
      "View any syntax errors highlighted in the error panel.",
      "Copy the formatted, readable JSON from the output."
    ],
    faqs: [
      { q: "What is JSON formatting?", a: "JSON formatting (or beautifying) adds indentation and line breaks to compact JSON data, making it easy for humans to read and understand. It does not change the data itself." },
      { q: "Can this tool validate JSON?", a: "Yes. Our JSON formatter also validates your JSON and reports any syntax errors such as missing commas, unclosed brackets, or invalid characters." },
      { q: "Is my JSON data safe?", a: "Absolutely. All JSON processing happens entirely in your browser. Your data is never sent to any server, ensuring complete privacy and security." }
    ]
  },
  {
    id: "html-validator",
    name: "HTML Validator",
    description: "Validate HTML code for errors and missing tags. Check HTML syntax and structure online.",
    longDescription: "Our HTML Validator checks your HTML code for syntax errors, unclosed tags, missing attributes, and structural problems. Valid HTML improves cross-browser compatibility, accessibility, and search engine crawlability. Get instant feedback on your markup with clear error messages.",
    category: "Code",
    keywords: ["html validator", "validate html online", "html checker", "html syntax checker", "check html code", "html error checker", "html validation tool", "w3c html validator alternative", "free html validator"],
    slug: "html-validator",
    howToSteps: [
      "Paste your HTML code into the input area.",
      "Click 'Validate HTML' to check for errors.",
      "Review the list of errors and warnings shown below.",
      "Fix the reported issues and re-validate until no errors remain."
    ],
    faqs: [
      { q: "Why is HTML validation important?", a: "Valid HTML ensures your webpage displays correctly across all browsers, improves accessibility for screen readers, and makes it easier for search engine bots to crawl and index your content." },
      { q: "What kinds of errors does this validator detect?", a: "It detects unclosed tags, missing required attributes, invalid nesting, deprecated elements, and other common HTML syntax mistakes." },
      { q: "Does invalid HTML affect SEO?", a: "Yes. While search engines are forgiving, significant HTML errors can prevent bots from correctly parsing your content, potentially hurting your rankings." }
    ]
  },
  {
    id: "css-validator",
    name: "CSS Validator",
    description: "Validate CSS code for syntax errors and mismatched braces. Check your stylesheet online.",
    longDescription: "Our CSS Validator checks your stylesheets for syntax errors, invalid property values, missing semicolons, and mismatched braces. Clean, valid CSS renders consistently across all browsers and prevents unexpected layout issues. Works with CSS3, custom properties, and all modern CSS features.",
    category: "Code",
    keywords: ["css validator", "validate css online", "css checker", "css syntax checker", "check css code", "css error checker", "css validation tool", "online css validator free", "css linter"],
    slug: "css-validator",
    howToSteps: [
      "Paste your CSS code into the input box.",
      "Click 'Validate CSS' to check your stylesheet.",
      "Review the errors and warnings listed.",
      "Correct the issues in your CSS and re-validate."
    ],
    faqs: [
      { q: "What does a CSS validator check?", a: "A CSS validator checks for syntax errors like typos in property names, missing semicolons, unclosed braces, invalid values, and unknown at-rules." },
      { q: "Does this validator support CSS3?", a: "Yes. Our CSS validator supports all CSS3 features including flexbox, grid, custom properties (variables), transitions, animations, and media queries." },
      { q: "Can invalid CSS affect page rendering?", a: "Yes. Invalid CSS rules are often ignored by browsers, causing styles to not apply as expected. Validation helps you find and fix these silent failures." }
    ]
  },
  {
    id: "js-obfuscator",
    name: "JS Obfuscator",
    description: "Obfuscate JavaScript code online to protect your source code from being read.",
    longDescription: "Our JavaScript Obfuscator transforms your readable JS code into a scrambled, hard-to-reverse version by renaming variables, encoding strings, and restructuring logic. Use it to protect proprietary algorithms, API keys embedded in client-side code, or any JavaScript you don't want competitors to easily copy.",
    category: "Code",
    keywords: ["js obfuscator", "javascript obfuscator", "obfuscate javascript", "protect javascript code", "js code protection", "javascript encryption", "source code obfuscation", "hide javascript code", "online js obfuscator free"],
    slug: "js-obfuscator",
    howToSteps: [
      "Paste your JavaScript code into the input field.",
      "Click 'Obfuscate' to transform the code.",
      "Copy the obfuscated output — it still runs the same but is hard to read.",
      "Replace your original script with the obfuscated version."
    ],
    faqs: [
      { q: "Is obfuscated JavaScript still functional?", a: "Yes. Obfuscation transforms the code's appearance while preserving its exact behavior. The obfuscated code runs in any browser just like the original." },
      { q: "Can obfuscated JavaScript be reversed?", a: "With enough effort, obfuscated code can be deobfuscated. Obfuscation raises the difficulty bar significantly but is not 100% unbreakable. For sensitive data, use server-side logic instead." },
      { q: "Does obfuscation affect performance?", a: "Slightly. Obfuscated code is often slightly larger and may run marginally slower. However, the difference is typically negligible for most use cases." }
    ]
  },
  {
    id: "js-deobfuscator",
    name: "JS Deobfuscator",
    description: "Deobfuscate and decode obfuscated JavaScript code online.",
    longDescription: "Our JS Deobfuscator helps you decode and reverse-engineer obfuscated JavaScript code. It unscrambles hex-encoded strings, restores readable variable names where possible, and reformats the code for easy analysis. Useful for security researchers, developers debugging third-party scripts, and understanding minified library code.",
    category: "Code",
    keywords: ["js deobfuscator", "javascript deobfuscator", "deobfuscate js online", "decode javascript", "reverse obfuscation", "unminify javascript", "js decoder", "obfuscated code reader", "online js deobfuscator free"],
    slug: "js-deobfuscator",
    howToSteps: [
      "Paste the obfuscated JavaScript code into the input area.",
      "Click 'Deobfuscate' to process the code.",
      "Review the decoded, more readable output.",
      "Use the output for analysis or debugging purposes."
    ],
    faqs: [
      { q: "Can every obfuscated JS be fully deobfuscated?", a: "Not always. Simple obfuscation like hex encoding can be fully reversed, but advanced obfuscation using control-flow flattening may only be partially decoded. Our tool handles most common obfuscation patterns." },
      { q: "Is it legal to deobfuscate JavaScript?", a: "It depends on your jurisdiction and the code's license. For security research on your own code or public code, it's generally fine. Always check the terms of service of the software." },
      { q: "What types of obfuscation does this tool handle?", a: "Our tool handles hex-encoded strings, eval-based obfuscation, base64 encoding, and basic variable renaming. It does not handle all advanced commercial obfuscators." }
    ]
  },
  {
    id: "code-beautifier",
    name: "Code Beautifier",
    description: "Beautify and format code online. Pretty print and indent code automatically.",
    longDescription: "Our Code Beautifier automatically formats and indents HTML, CSS, and JavaScript code with consistent spacing and line breaks. Readable, well-formatted code is easier to debug, review, and maintain. Perfect for unminifying production code, standardizing indentation across a team, or cleaning up code pasted from Stack Overflow.",
    category: "Code",
    keywords: ["code beautifier", "code formatter", "format code online", "indent code", "pretty print code", "unminify code", "code pretty printer", "html css js formatter", "online code beautifier free"],
    slug: "code-beautifier",
    howToSteps: [
      "Select your code language (HTML, CSS, or JavaScript).",
      "Paste your unformatted or minified code into the input field.",
      "Click 'Beautify' to auto-format the code.",
      "Copy the neatly indented output for use in your project."
    ],
    faqs: [
      { q: "What languages does the code beautifier support?", a: "Our tool supports HTML, CSS, and JavaScript. It applies language-specific formatting rules for proper indentation and readability." },
      { q: "Can I use this to unminify production code?", a: "Yes. Pasting minified production code and clicking Beautify will restore readable formatting, making it much easier to understand and debug." },
      { q: "Does beautifying code change its functionality?", a: "No. Beautifying only adds whitespace and line breaks for readability. The logic and output of the code remain completely unchanged." }
    ]
  },
  {
    id: "code-to-image",
    name: "Code to Image",
    description: "Convert code snippets to beautiful PNG images for sharing on social media.",
    longDescription: "Our Code to Image tool creates stunning, shareable PNG screenshots of your code with syntax highlighting, beautiful themes, and customizable backgrounds. Perfect for Twitter/X posts, blog articles, presentations, and developer portfolios. Choose from multiple themes and export high-quality images in seconds — no design skills needed.",
    category: "Code",
    keywords: ["code to image", "code screenshot", "code snippet image", "code to png", "share code as image", "beautiful code screenshot", "syntax highlighted code image", "code card generator", "developer social card"],
    slug: "code-to-image",
    howToSteps: [
      "Paste your code snippet into the editor.",
      "Choose a color theme and background style.",
      "Optionally set the language for syntax highlighting.",
      "Click 'Export as PNG' to download your code image."
    ],
    faqs: [
      { q: "Why share code as an image?", a: "Images are easier to share on platforms like Twitter, Instagram, and LinkedIn that don't support code formatting. A visually appealing code image also gets more engagement than plain text." },
      { q: "What themes are available?", a: "We offer popular themes like dark mode, light mode, and various color schemes. You can choose gradient backgrounds or solid colors." },
      { q: "What resolution are the exported images?", a: "Images are exported at high resolution (2x pixel ratio) to look sharp on Retina displays and when posted on social media." }
    ]
  },

  // ── CSS Tools ────────────────────────────────────────────────────────────────
  {
    id: "css-gradient",
    name: "CSS Gradient Generator",
    description: "Generate beautiful CSS linear gradients online. Pick colors and create gradient code instantly.",
    longDescription: "Our CSS Gradient Generator lets you visually create stunning linear, radial, and conic gradients with a live preview. Pick your colors, adjust the angle, and copy the ready-to-use CSS code with a single click. Supports multi-stop gradients, transparency, and all modern browsers — perfect for backgrounds, buttons, and hero sections.",
    category: "CSS",
    keywords: ["css gradient generator", "linear gradient generator", "css gradient maker", "radial gradient css", "gradient code generator", "css background gradient", "create css gradient online", "gradient color picker", "free gradient generator"],
    slug: "css-gradient",
    howToSteps: [
      "Select the gradient type: linear, radial, or conic.",
      "Pick your start and end colors using the color pickers.",
      "Adjust the gradient angle or direction.",
      "Copy the generated CSS code and paste it into your stylesheet."
    ],
    faqs: [
      { q: "What types of CSS gradients can I create?", a: "You can create linear gradients (straight lines), radial gradients (circles/ellipses), and conic gradients (pie-chart style). All are supported in modern browsers." },
      { q: "Can I add more than two color stops?", a: "Yes. You can add multiple color stops to create complex multi-color gradients. Each stop can have a custom color and position." },
      { q: "Do CSS gradients work in all browsers?", a: "CSS gradients are supported in all modern browsers including Chrome, Firefox, Safari, and Edge. For very old browsers (IE9), a fallback solid color is recommended." }
    ]
  },
  {
    id: "box-shadow",
    name: "Box Shadow Generator",
    description: "Generate CSS box-shadow code visually. Customize offset, blur, spread and color with live preview.",
    longDescription: "Our CSS Box Shadow Generator lets you design beautiful box shadows visually with sliders for horizontal offset, vertical offset, blur radius, spread radius, color, and opacity. See a live preview of your shadow and copy the final CSS with one click. Supports inset shadows and multiple layers.",
    category: "CSS",
    keywords: ["box shadow generator", "css box shadow", "css shadow generator", "drop shadow css", "box-shadow tool", "css shadow maker", "inset shadow generator", "online box shadow generator", "free css shadow tool"],
    slug: "box-shadow",
    howToSteps: [
      "Adjust the horizontal and vertical offset sliders.",
      "Set the blur radius and spread radius.",
      "Choose a shadow color and opacity.",
      "Copy the generated box-shadow CSS property."
    ],
    faqs: [
      { q: "What is a CSS box shadow?", a: "CSS box-shadow adds a shadow effect around an element's frame. You can control its size, color, blur, and position to create subtle or dramatic depth effects." },
      { q: "Can I create multiple box shadows?", a: "Yes. CSS supports multiple box shadows on a single element, separated by commas. This allows layered shadow effects." },
      { q: "What is the difference between box-shadow and filter: drop-shadow?", a: "box-shadow follows the element's bounding box (rectangle). filter: drop-shadow follows the element's actual shape, including transparent areas, making it better for irregular shapes like PNG images." }
    ]
  },
  {
    id: "border-radius",
    name: "Border Radius Generator",
    description: "Generate CSS border-radius values with a visual editor. Create custom rounded corners.",
    longDescription: "Our Border Radius Generator gives you a visual editor to create custom CSS border-radius values for all four corners independently. Create pill shapes, circles, organic blob shapes, and subtle rounded rectangles. The live preview shows exactly how your element will look, and you can copy the CSS instantly.",
    category: "CSS",
    keywords: ["border radius generator", "css border radius", "rounded corners generator", "css rounded corners", "border-radius tool", "css shape generator", "circle css generator", "pill shape css", "online border radius generator"],
    slug: "border-radius",
    howToSteps: [
      "Drag the corner sliders to set each corner's radius independently.",
      "Toggle between shorthand and individual corner values.",
      "Preview the shape in the live preview box.",
      "Copy the border-radius CSS property code."
    ],
    faqs: [
      { q: "Can I set different radii for each corner?", a: "Yes. You can set unique radius values for top-left, top-right, bottom-right, and bottom-left corners independently, enabling asymmetric shapes." },
      { q: "How do I make a perfect circle with CSS?", a: "Set border-radius to 50% on an element with equal width and height to create a perfect circle." },
      { q: "What is the elliptical border-radius syntax?", a: "CSS border-radius supports an elliptical form: border-radius: Xpx / Ypx, where X is the horizontal radius and Y is the vertical radius for each corner." }
    ]
  },
  {
    id: "color-palette",
    name: "Color Palette Generator",
    description: "Generate harmonious color palettes for your design projects online.",
    longDescription: "Our Color Palette Generator creates beautiful, harmonious color schemes based on color theory — complementary, analogous, triadic, tetradic, and monochromatic palettes. Perfect for web designers, UI/UX designers, and developers choosing brand colors. Copy HEX, RGB, or HSL values for each color instantly.",
    category: "CSS",
    keywords: ["color palette generator", "color scheme generator", "color combination generator", "css colors", "complementary colors", "web design colors", "brand color palette", "color picker online", "free color palette tool"],
    slug: "color-palette",
    howToSteps: [
      "Pick a base color using the color picker.",
      "Choose a palette type: complementary, analogous, triadic, etc.",
      "Browse the generated harmonious color swatches.",
      "Click any color to copy its HEX, RGB, or HSL value."
    ],
    faqs: [
      { q: "What are harmonious color palettes?", a: "Harmonious palettes are color combinations that look visually pleasing together, based on their positions on the color wheel — like complementary (opposite) or analogous (adjacent) colors." },
      { q: "Can I export the palette?", a: "Yes. You can copy individual color values in HEX, RGB, or HSL format, or copy the entire palette as a CSS custom properties block." },
      { q: "How many colors does each palette contain?", a: "Our tool generates palettes of 5 colors by default, giving you a primary, secondary, accent, and two neutral tones suitable for a complete design system." }
    ]
  },
  {
    id: "css-button",
    name: "CSS Button Generator",
    description: "Generate custom CSS buttons with gradients, shadows and hover effects online.",
    longDescription: "Our CSS Button Generator lets you design beautiful, production-ready buttons with custom colors, gradients, borders, rounded corners, box shadows, and hover effects — all with a live preview. Copy the complete CSS and HTML with one click. No design tools or preprocessors required.",
    category: "CSS",
    keywords: ["css button generator", "custom css button", "button style generator", "html button designer", "css button styles", "hover effect button css", "gradient button css", "styled button generator", "online button generator free"],
    slug: "css-button",
    howToSteps: [
      "Choose your button text, background color, and text color.",
      "Adjust border radius, padding, and font size.",
      "Add shadow effects and hover color transitions.",
      "Copy the generated HTML and CSS for your button."
    ],
    faqs: [
      { q: "Can I create buttons with hover animations?", a: "Yes. The generator includes options for hover background color, transition duration, and scale effects so your buttons respond to user interaction." },
      { q: "Does the generator output clean, production-ready CSS?", a: "Yes. The output is clean, well-structured CSS that you can paste directly into your stylesheet without modification." },
      { q: "Can I create outlined or ghost buttons?", a: "Yes. Set the background to transparent and add a border to create outlined ghost buttons, which are popular in modern UI design." }
    ]
  },
  {
    id: "css-animation",
    name: "CSS Animation Generator",
    description: "Create CSS keyframe animations online with a visual editor.",
    longDescription: "Our CSS Animation Generator creates @keyframes animations visually. Choose from prebuilt animations like fade, bounce, slide, rotate, and pulse — or build custom animations with a keyframe editor. Export the complete CSS animation code ready to drop into any project. No JavaScript needed.",
    category: "CSS",
    keywords: ["css animation generator", "keyframe animation generator", "css keyframes online", "animate css online", "css transition generator", "css animation maker", "web animation css", "free css animation tool", "create css animation"],
    slug: "css-animation",
    howToSteps: [
      "Select an animation type from the preset library.",
      "Customize duration, timing function, delay, and iteration count.",
      "Preview the animation on a live element.",
      "Copy the generated @keyframes and animation CSS."
    ],
    faqs: [
      { q: "Do CSS animations work without JavaScript?", a: "Yes. CSS animations are entirely handled by the browser's rendering engine without any JavaScript. They are performant and battery-efficient." },
      { q: "What is the difference between CSS transitions and animations?", a: "Transitions animate between two states (like a hover effect). Animations use @keyframes and can have multiple steps, loops, and complex sequences." },
      { q: "Do CSS animations affect page performance?", a: "Modern CSS animations using transform and opacity are hardware-accelerated and do not trigger layout reflows, making them very performant on most devices." }
    ]
  },
  {
    id: "glassmorphism",
    name: "Glassmorphism Generator",
    description: "Generate glassmorphism CSS effects with backdrop-filter and transparency online.",
    longDescription: "Our Glassmorphism Generator creates the popular frosted-glass UI effect using CSS backdrop-filter, background transparency, and subtle borders. Adjust blur intensity, background opacity, border, and border-radius to design stunning glass cards and panels. Copy the complete CSS code and apply it to any element.",
    category: "CSS",
    keywords: ["glassmorphism generator", "glass effect css", "backdrop filter css", "frosted glass css", "glassmorphism css code", "glass ui design", "blur background css", "glassmorphism design tool", "frosted glass effect generator"],
    slug: "glassmorphism",
    howToSteps: [
      "Adjust the blur strength slider to control the frosted effect.",
      "Set the background transparency (alpha) level.",
      "Choose a border color and width for the glass edge.",
      "Copy the generated CSS and apply it to your element."
    ],
    faqs: [
      { q: "What is glassmorphism?", a: "Glassmorphism is a UI design trend that creates a frosted-glass look using CSS backdrop-filter blur, semi-transparent backgrounds, and subtle borders to give depth to interface elements." },
      { q: "Does backdrop-filter work in all browsers?", a: "backdrop-filter is supported in Chrome, Edge, Safari, and Firefox (with a flag in older versions). For Firefox, a -webkit prefix may be needed. Always check browser compatibility for your target audience." },
      { q: "Can glassmorphism affect performance?", a: "Excessive use of backdrop-filter can reduce performance on low-end devices since it requires the browser to blur everything behind the element. Use it sparingly for best results." }
    ]
  },
  {
    id: "neumorphism",
    name: "Neumorphism Generator",
    description: "Generate neumorphism soft UI CSS effects online with live preview.",
    longDescription: "Our Neumorphism Generator creates the trendy soft UI/neumorphic design effect using CSS box shadows that simulate raised or sunken surfaces. Adjust background color, shadow distance, blur, and intensity to achieve the perfect soft plastic look. Get the complete CSS code with one click.",
    category: "CSS",
    keywords: ["neumorphism generator", "soft ui css", "neumorphic design", "soft shadow css", "neumorphism css code", "soft ui generator", "clay ui css", "neumorphism maker online", "skeuomorphism css"],
    slug: "neumorphism",
    howToSteps: [
      "Choose a base background color for your element.",
      "Adjust the shadow size and blur level.",
      "Toggle between raised and inset (sunken) mode.",
      "Copy the generated box-shadow CSS for your component."
    ],
    faqs: [
      { q: "What is neumorphism in UI design?", a: "Neumorphism (new skeuomorphism) creates the illusion of raised or sunken plastic surfaces using dual box shadows — one lighter shadow above-left and one darker shadow below-right — on same-color backgrounds." },
      { q: "Is neumorphism accessible?", a: "Neumorphic designs can have low contrast, which makes them harder to perceive for users with visual impairments. Always ensure sufficient contrast between interactive elements and their backgrounds." },
      { q: "What's the difference between neumorphism and skeuomorphism?", a: "Skeuomorphism mimics real-world textures and materials (e.g., leather, wood). Neumorphism is more minimal and modern, using subtle shadows on clean, same-tone surfaces." }
    ]
  },
  {
    id: "favicon-generator",
    name: "Favicon Generator",
    description: "Generate favicon.ico and PNG icons for your website from text or emoji.",
    longDescription: "Our Favicon Generator creates website favicons (the small icon shown in browser tabs) from text, emoji, or simple shapes. Generate multiple sizes (16×16, 32×32, 180×180) in PNG format, ready for use in any website. No design software needed — just type your letter or emoji and download.",
    category: "CSS",
    keywords: ["favicon generator", "create favicon online", "website icon generator", "favicon maker", "ico file generator", "browser tab icon", "favicon from text", "emoji favicon", "free favicon generator"],
    slug: "favicon-generator",
    howToSteps: [
      "Enter your website's initial letter or choose an emoji.",
      "Select a background color and text/emoji color.",
      "Preview the favicon in a simulated browser tab.",
      "Download the PNG favicon and add it to your website's <head>."
    ],
    faqs: [
      { q: "What size should a favicon be?", a: "The standard favicon sizes are 16×16 and 32×32 pixels for browser tabs. For Apple touch icons (iOS), 180×180 is recommended. Our tool generates all necessary sizes." },
      { q: "How do I add a favicon to my website?", a: "Place the favicon.png file in your website's root directory and add this tag to your HTML <head>: <link rel=\"icon\" type=\"image/png\" href=\"/favicon.png\">." },
      { q: "Can I create a favicon from an emoji?", a: "Yes. Our tool supports any Unicode emoji as the favicon icon. Emoji favicons are trendy, distinctive, and look great on modern browsers." }
    ]
  },
  {
    id: "responsive-preview",
    name: "Responsive Preview",
    description: "Preview any website in different screen sizes and devices online.",
    longDescription: "Our Responsive Preview tool lets you check how any website looks on different screen sizes — mobile, tablet, laptop, and desktop — simultaneously. Enter a URL and instantly see responsive layout issues without switching devices or resizing your browser. Essential for testing mobile-first designs.",
    category: "CSS",
    keywords: ["responsive preview", "mobile preview tool", "responsive design tester", "screen size preview", "device preview online", "mobile site checker", "responsive web design test", "viewport size tester", "free responsive preview tool"],
    slug: "responsive-preview",
    howToSteps: [
      "Enter the URL of the website you want to preview.",
      "Select from preset device sizes (mobile, tablet, desktop).",
      "View the website rendered in the chosen viewport dimensions.",
      "Identify and fix any responsive design issues."
    ],
    faqs: [
      { q: "Why test responsive design?", a: "Over 55% of web traffic comes from mobile devices. Responsive design ensures your website looks good and works properly on all screen sizes, which is also a Google ranking factor." },
      { q: "Can I preview any website URL?", a: "You can preview most publicly accessible websites. Some sites block iframe embedding via X-Frame-Options headers, which will prevent previewing." },
      { q: "What device presets are available?", a: "We include presets for common devices: 375px mobile, 768px tablet, 1024px laptop, and 1440px desktop widths, matching the most common viewport breakpoints." }
    ]
  },

  // ── Data Tools ───────────────────────────────────────────────────────────────
  {
    id: "base64-encoder",
    name: "Base64 Encoder",
    description: "Encode text to Base64 format online. Convert strings to base64 encoding instantly.",
    longDescription: "Our Base64 Encoder instantly converts any text string or binary data to its Base64 encoded representation. Base64 encoding is widely used in data URIs, email attachments (MIME), JSON Web Tokens (JWT), and embedding binary data in text-based formats. All processing happens in your browser — your data never leaves your device.",
    category: "Data",
    keywords: ["base64 encoder", "text to base64", "encode base64 online", "base64 conversion", "string to base64", "base64 encode tool", "data uri encoder", "jwt base64", "free base64 encoder"],
    slug: "base64-encoder",
    howToSteps: [
      "Type or paste the text you want to encode into the input field.",
      "Click 'Encode to Base64' to convert.",
      "Copy the Base64 encoded string from the output area.",
      "Use the encoded string in your application, data URI, or JWT."
    ],
    faqs: [
      { q: "What is Base64 encoding?", a: "Base64 is an encoding scheme that converts binary data (or text) into a string of ASCII characters using a 64-character alphabet. It's used to safely transmit binary data over text-based protocols." },
      { q: "Does Base64 encoding encrypt my data?", a: "No. Base64 is encoding, not encryption. Encoded data can be easily decoded by anyone. Do not use it to protect sensitive information." },
      { q: "Why does Base64 increase data size?", a: "Base64 represents every 3 bytes of data as 4 characters, resulting in roughly 33% larger output. This size increase is a trade-off for safe text-based transmission." }
    ]
  },
  {
    id: "base64-decoder",
    name: "Base64 Decoder",
    description: "Decode Base64 encoded strings back to plain text online.",
    longDescription: "Our Base64 Decoder instantly converts Base64 encoded strings back to their original plain text or binary content. Useful for decoding JWT tokens, email attachments, data URIs, and API responses. Supports standard Base64 and URL-safe Base64 variants. 100% client-side — your data stays private.",
    category: "Data",
    keywords: ["base64 decoder", "base64 to text", "decode base64 online", "base64 decode tool", "jwt decoder", "decode base64 string", "base64 converter", "url-safe base64 decoder", "free base64 decoder"],
    slug: "base64-decoder",
    howToSteps: [
      "Paste the Base64 encoded string into the input field.",
      "Click 'Decode from Base64' to convert.",
      "View the decoded plain text in the output area.",
      "Copy the decoded result for use in your project."
    ],
    faqs: [
      { q: "How do I know if a string is Base64 encoded?", a: "Base64 strings contain only letters (A-Z, a-z), numbers (0-9), +, /, and = padding characters. They often end with one or two = signs." },
      { q: "Can I decode JWT tokens with this tool?", a: "Yes. JWT tokens have three Base64-encoded parts separated by dots. You can decode the header and payload parts (but not the signature) using our decoder." },
      { q: "What is URL-safe Base64?", a: "URL-safe Base64 replaces + with - and / with _ to make the encoded string safe for use in URLs and filenames without percent-encoding." }
    ]
  },
  {
    id: "url-encoder",
    name: "URL Encoder",
    description: "Encode URLs and special characters for use in query strings online.",
    longDescription: "Our URL Encoder (percent-encoding) converts special characters in URLs — like spaces, &, =, ?, and #— into their encoded equivalents (e.g., space becomes %20). Properly encoded URLs are required for query parameters, form submissions, and API calls to work correctly across all browsers and servers.",
    category: "Data",
    keywords: ["url encoder", "percent encoding", "encode url online", "urlencode", "query string encoder", "special characters url", "url encoding tool", "encode url parameters", "free url encoder"],
    slug: "url-encoder",
    howToSteps: [
      "Paste the URL or query string you want to encode.",
      "Click 'Encode URL' to percent-encode the special characters.",
      "Copy the encoded URL from the output.",
      "Use the encoded string in your application, API call, or HTML."
    ],
    faqs: [
      { q: "What is URL encoding?", a: "URL encoding (percent-encoding) replaces unsafe ASCII characters in URLs with a % followed by two hexadecimal digits. For example, a space becomes %20." },
      { q: "When do I need to URL-encode a string?", a: "You need to URL-encode data when passing it as a query parameter value, in form submissions, or in any part of a URL that allows only a restricted character set." },
      { q: "Should I encode the full URL or just the parameters?", a: "You should only encode the values of query parameters, not the entire URL. Encoding the full URL will also encode the : and / characters, making it invalid." }
    ]
  },
  {
    id: "url-decoder",
    name: "URL Decoder",
    description: "Decode URL-encoded strings back to readable text online.",
    longDescription: "Our URL Decoder converts percent-encoded URLs back to human-readable text. Decode query parameters from HTTP logs, form data, or API requests to understand what data is being transmitted. Handles both application/x-www-form-urlencoded and standard percent encoding formats.",
    category: "Data",
    keywords: ["url decoder", "percent decode", "decode url online", "urldecode", "decode query string", "url decode tool", "percent encoding decoder", "decode url parameters", "free url decoder"],
    slug: "url-decoder",
    howToSteps: [
      "Paste the URL-encoded string into the input field.",
      "Click 'Decode URL' to convert percent-encoded characters.",
      "View the human-readable decoded output.",
      "Copy the decoded string for analysis or use."
    ],
    faqs: [
      { q: "What does URL decoding do?", a: "URL decoding reverses percent-encoding, converting sequences like %20 back to a space, %26 back to &, and %3D back to =, making the string human-readable." },
      { q: "When would I need to decode a URL?", a: "You'd need to decode a URL when reading server logs, debugging API calls, parsing query strings from form data, or analyzing URLs shared via chat or email." },
      { q: "What is the difference between decodeURI and decodeURIComponent?", a: "decodeURI decodes a full URL, preserving structural characters like /, ?, and #. decodeURIComponent decodes a URL component (like a parameter value), converting all encoded characters." }
    ]
  },
  {
    id: "number-base-converter",
    name: "Number Base Converter",
    description: "Convert numbers between decimal, hexadecimal, binary and octal bases online.",
    longDescription: "Our Number Base Converter instantly converts numbers between decimal (base 10), hexadecimal (base 16), binary (base 2), and octal (base 8). Enter a number in any base and see all other representations simultaneously. Essential for computer science students, embedded systems developers, and web developers working with CSS hex colors.",
    category: "Data",
    keywords: ["number base converter", "decimal to binary", "decimal to hexadecimal", "binary to decimal", "hex to decimal", "octal converter", "base conversion tool", "number system converter", "free number base converter online"],
    slug: "number-base-converter",
    howToSteps: [
      "Enter a number in the input field for any base (decimal, hex, binary, or octal).",
      "The converter instantly shows the equivalent in all other number bases.",
      "Copy the result in your preferred base.",
      "Use it for programming, CSS colors, or computer science studies."
    ],
    faqs: [
      { q: "What number bases does this converter support?", a: "Our converter supports decimal (base 10), binary (base 2), octal (base 8), and hexadecimal (base 16) — the four most common bases in computing." },
      { q: "How do I convert a hex color code to decimal?", a: "Enter the hex value (without #) into the hexadecimal field. The tool will instantly show the decimal equivalent for each color component." },
      { q: "What is the largest number this tool can convert?", a: "Our converter handles numbers up to JavaScript's safe integer limit (2^53 - 1 = 9,007,199,254,740,991) accurately." }
    ]
  },
  {
    id: "unix-timestamp",
    name: "Unix Timestamp Converter",
    description: "Convert Unix timestamps to human-readable dates and vice versa online.",
    longDescription: "Our Unix Timestamp Converter translates between Unix epoch timestamps (seconds since January 1, 1970) and human-readable date/time strings. Shows results in UTC and local time. Essential for debugging server logs, working with APIs, database timestamps, and JavaScript Date objects.",
    category: "Data",
    keywords: ["unix timestamp converter", "epoch converter", "timestamp to date", "date to timestamp", "unix time converter", "epoch time tool", "convert unix timestamp online", "utc timestamp converter", "free epoch converter"],
    slug: "unix-timestamp",
    howToSteps: [
      "Enter a Unix timestamp (in seconds or milliseconds) to convert to a date.",
      "Or enter a date and time to convert to a Unix timestamp.",
      "View the result in both UTC and your local timezone.",
      "Copy the converted value for use in your code or database."
    ],
    faqs: [
      { q: "What is a Unix timestamp?", a: "A Unix timestamp is the number of seconds elapsed since the Unix epoch — January 1, 1970, 00:00:00 UTC. It is the standard way to represent time in most programming languages and databases." },
      { q: "Should I use seconds or milliseconds?", a: "Most Unix systems and databases use seconds. JavaScript's Date.now() and many APIs return milliseconds. Our converter supports both automatically." },
      { q: "What is the Unix year 2038 problem?", a: "32-bit systems store Unix timestamps as signed 32-bit integers, which will overflow on January 19, 2038. Modern 64-bit systems are not affected." }
    ]
  },
  {
    id: "csv-to-json",
    name: "CSV to JSON Converter",
    description: "Convert CSV files and data to JSON format online instantly.",
    longDescription: "Our CSV to JSON Converter transforms comma-separated values (CSV) data into structured JSON format instantly. Automatically detects headers from the first row and creates a JSON array of objects. Perfect for importing spreadsheet data into web apps, Node.js scripts, or REST APIs.",
    category: "Data",
    keywords: ["csv to json converter", "convert csv to json online", "csv json transform", "spreadsheet to json", "csv parser online", "import csv as json", "csv converter free", "csv to json tool", "online csv to json"],
    slug: "csv-to-json",
    howToSteps: [
      "Paste your CSV data into the input area, or upload a CSV file.",
      "Ensure the first row contains column headers.",
      "Click 'Convert to JSON' to transform the data.",
      "Copy or download the resulting JSON array."
    ],
    faqs: [
      { q: "Does the first row need to be headers?", a: "By default, yes — the tool treats the first row as column names for the JSON keys. You can toggle this if your CSV has no headers." },
      { q: "What delimiters are supported?", a: "Our converter supports comma (,), semicolon (;), and tab-delimited CSV files. It auto-detects the delimiter in most cases." },
      { q: "Can I convert large CSV files?", a: "Yes. Since processing happens in your browser, performance depends on your device. Files up to several MB convert instantly on modern computers." }
    ]
  },
  {
    id: "json-to-csv",
    name: "JSON to CSV Converter",
    description: "Convert JSON data to CSV format online. Export JSON as comma-separated values.",
    longDescription: "Our JSON to CSV Converter transforms JSON arrays of objects into a downloadable CSV spreadsheet. Automatically extracts all unique keys as column headers and flattens nested structures. Perfect for exporting API data to Excel, Google Sheets, or any data analysis tool.",
    category: "Data",
    keywords: ["json to csv converter", "convert json to csv online", "json export csv", "json to spreadsheet", "json to excel", "download json as csv", "json data export", "online json to csv tool", "free json converter"],
    slug: "json-to-csv",
    howToSteps: [
      "Paste your JSON array (of objects) into the input area.",
      "Click 'Convert to CSV' to transform the data.",
      "Preview the CSV output in the results area.",
      "Copy the CSV or download it as a .csv file."
    ],
    faqs: [
      { q: "What JSON structure does this tool accept?", a: "The tool accepts a JSON array of objects, where each object represents a row. For example: [{\"name\":\"Alice\",\"age\":30},{\"name\":\"Bob\",\"age\":25}]." },
      { q: "Does it handle nested JSON objects?", a: "Deeply nested objects are stringified into a single cell. For complex nested structures, we recommend flattening the JSON first." },
      { q: "Can I open the CSV in Excel?", a: "Yes. The generated CSV is compatible with Microsoft Excel, Google Sheets, LibreOffice Calc, and any other spreadsheet application." }
    ]
  },
  {
    id: "xml-to-json",
    name: "XML to JSON Converter",
    description: "Convert XML data to JSON format online.",
    longDescription: "Our XML to JSON Converter parses XML documents and transforms them into equivalent JSON structures instantly. Handles attributes, nested elements, namespaces, and CDATA sections. Perfect for consuming SOAP APIs, RSS feeds, or legacy XML data in modern JavaScript applications.",
    category: "Data",
    keywords: ["xml to json converter", "convert xml to json online", "xml parser online", "xml json transform", "soap to json", "rss to json", "xml data converter", "online xml to json tool", "free xml converter"],
    slug: "xml-to-json",
    howToSteps: [
      "Paste your XML data into the input field.",
      "Click 'Convert to JSON' to parse and transform.",
      "View the resulting JSON structure in the output.",
      "Copy the JSON for use in your JavaScript application or API."
    ],
    faqs: [
      { q: "Does this tool handle XML attributes?", a: "Yes. XML attributes are converted to JSON properties, typically prefixed with @ to distinguish them from child element content." },
      { q: "Can it parse RSS or Atom feeds?", a: "Yes. RSS and Atom are XML-based formats, so our converter will parse them into a JSON structure you can work with in JavaScript." },
      { q: "What happens with mixed content (text and child elements)?", a: "Mixed content is handled by placing the text in a #text key and sibling elements in their own keys, preserving all information from the original XML." }
    ]
  },
  {
    id: "fake-api-generator",
    name: "Fake API Data Generator",
    description: "Generate fake JSON API data for testing and prototyping online.",
    longDescription: "Our Fake API Data Generator creates realistic fake JSON datasets for testing, prototyping, and development. Generate arrays of users, products, posts, or custom schemas with realistic fake data including names, emails, addresses, dates, and more. Eliminate the need for a real backend during frontend development.",
    category: "Data",
    keywords: ["fake api generator", "mock data generator", "dummy json data", "test data generator", "fake json api", "random data generator", "mock api online", "prototype data generator", "free fake data generator"],
    slug: "fake-api-generator",
    howToSteps: [
      "Select a data template (users, products, posts, etc.) or define a custom schema.",
      "Set the number of records to generate.",
      "Click 'Generate Data' to create the fake dataset.",
      "Copy the JSON or use it directly in your application."
    ],
    faqs: [
      { q: "What types of fake data can I generate?", a: "You can generate user profiles (names, emails, avatars), products, blog posts, addresses, phone numbers, dates, and custom schemas with mixed field types." },
      { q: "Can I use this for frontend development without a backend?", a: "Yes. Generate the data once and store it as a JSON file, or use it inline in your component to prototype your UI without writing any backend code." },
      { q: "Is the generated data realistic?", a: "Yes. Our generator uses realistic templates for names, email patterns, addresses, and other common data types so your prototype looks authentic." }
    ]
  },

  // ── SEO Tools ────────────────────────────────────────────────────────────────
  {
    id: "meta-tag-generator",
    name: "Meta Tag Generator",
    description: "Generate HTML meta tags for SEO, title, description and keywords online.",
    longDescription: "Our Meta Tag Generator creates all the essential HTML meta tags for SEO — including title, description, keywords, author, robots directives, viewport, and canonical tags. Simply fill in your page details and get copy-paste ready HTML code that helps search engines understand and rank your content.",
    category: "SEO",
    keywords: ["meta tag generator", "seo meta tags", "html meta tags", "generate meta tags online", "meta description generator", "title tag generator", "seo tags generator", "html head tags", "free meta tag generator"],
    slug: "meta-tag-generator",
    howToSteps: [
      "Enter your page title, description, and keywords.",
      "Fill in optional fields like author, robots directive, and canonical URL.",
      "Click 'Generate Meta Tags' to create the code.",
      "Copy the generated HTML and paste it into your page's <head> section."
    ],
    faqs: [
      { q: "What is a meta description and why does it matter?", a: "A meta description is an HTML attribute that provides a brief summary of your page content. While not a direct ranking factor, it appears in Google search results and affects click-through rates." },
      { q: "How long should my meta description be?", a: "Google typically displays 155–160 characters of the meta description. Keep it concise, compelling, and include your target keyword naturally." },
      { q: "Are meta keywords still used by Google?", a: "No. Google has not used meta keywords as a ranking signal since 2009. However, other search engines like Yandex may still consider them." }
    ]
  },
  {
    id: "open-graph-generator",
    name: "Open Graph Generator",
    description: "Generate Open Graph meta tags for Facebook, Twitter and social media sharing.",
    longDescription: "Our Open Graph Generator creates og: and twitter: meta tags that control how your website appears when shared on Facebook, Twitter/X, LinkedIn, and other social platforms. Set your title, description, image, and URL to create rich, engaging link previews that drive more clicks from social media.",
    category: "SEO",
    keywords: ["open graph generator", "og tags generator", "social media meta tags", "facebook meta tags", "twitter card generator", "og:image", "og:title", "social sharing tags", "free open graph generator"],
    slug: "open-graph-generator",
    howToSteps: [
      "Enter your page URL, title, and description.",
      "Add an image URL for the social media preview thumbnail.",
      "Select your content type (website, article, video).",
      "Copy the generated Open Graph and Twitter Card meta tags."
    ],
    faqs: [
      { q: "What is the Open Graph protocol?", a: "The Open Graph protocol (ogp.me) is a set of meta tags developed by Facebook that enables any web page to become a rich object in a social graph, controlling how content appears when shared." },
      { q: "What image size should I use for og:image?", a: "The recommended og:image size is 1200×630 pixels (1.91:1 ratio). This displays well on Facebook, Twitter, and LinkedIn. Use PNG or JPEG format." },
      { q: "Do I need both Open Graph and Twitter Card tags?", a: "Ideally yes. While Twitter can fall back to Open Graph tags, specifying Twitter Card tags explicitly gives you more control over how your content appears on Twitter/X." }
    ]
  },
  {
    id: "keyword-density",
    name: "Keyword Density Checker",
    description: "Analyze keyword density and frequency in your text content for SEO optimization.",
    longDescription: "Our Keyword Density Checker analyzes the frequency of words and phrases in your text, showing which keywords appear most often and their density percentage. Use it to ensure your target keywords are present at the right density (typically 1–2%) and avoid keyword stuffing that could result in search engine penalties.",
    category: "SEO",
    keywords: ["keyword density checker", "keyword frequency analyzer", "seo keyword analyzer", "check keyword density", "keyword stuffing checker", "content seo tool", "keyword count tool", "text keyword analysis", "free keyword density tool"],
    slug: "keyword-density",
    howToSteps: [
      "Paste your article or web page content into the text area.",
      "Click 'Analyze' to calculate keyword frequencies.",
      "Review the keyword density table sorted by frequency.",
      "Adjust your content to hit the optimal 1–2% density for target keywords."
    ],
    faqs: [
      { q: "What is the ideal keyword density for SEO?", a: "Most SEO experts recommend a keyword density of 1–2% for your primary keyword. Higher densities can be seen as keyword stuffing and may result in a Google penalty." },
      { q: "Does keyword density directly affect rankings?", a: "Keyword density is a minor ranking signal today. What matters more is semantic relevance — using related terms, synonyms, and topical coverage. But your target keyword should still appear naturally throughout the content." },
      { q: "Should I include stop words in the analysis?", a: "Our tool filters out common stop words (the, is, at, etc.) by default so you see meaningful content keywords. You can toggle stop word filtering on or off." }
    ]
  },
  {
    id: "robots-txt",
    name: "Robots.txt Generator",
    description: "Generate robots.txt files for your website to control search engine crawlers.",
    longDescription: "Our Robots.txt Generator creates a valid robots.txt file that instructs search engine crawlers (Googlebot, Bingbot, etc.) which pages to crawl and which to ignore. Properly configured robots.txt prevents crawl waste, protects private pages, and ensures search engines focus on your most important content.",
    category: "SEO",
    keywords: ["robots txt generator", "create robots.txt", "robots.txt file generator", "googlebot disallow", "search engine crawler control", "seo robots file", "sitemap robots.txt", "block crawler robots.txt", "free robots txt generator"],
    slug: "robots-txt",
    howToSteps: [
      "Select which search engine bots to configure (all or specific).",
      "Add paths you want to disallow (block from crawling).",
      "Add your sitemap URL.",
      "Copy or download the generated robots.txt file and upload it to your domain root."
    ],
    faqs: [
      { q: "What is a robots.txt file?", a: "A robots.txt file is a plain text file at the root of your website that tells search engine crawlers which pages or sections they should or should not crawl." },
      { q: "Does robots.txt prevent pages from appearing in search results?", a: "No. Disallowing a page in robots.txt prevents crawling but doesn't guarantee it won't appear in search results if other sites link to it. Use noindex meta tags for that." },
      { q: "Where should I place the robots.txt file?", a: "The robots.txt file must be placed at the root of your domain: https://yourdomain.com/robots.txt. It won't work in subdirectories." }
    ]
  },
  {
    id: "sitemap-generator",
    name: "Sitemap Generator",
    description: "Generate XML sitemaps for your website to improve search engine indexing.",
    longDescription: "Our XML Sitemap Generator creates a valid sitemap.xml file that helps Google, Bing, and other search engines discover and index all pages on your website. Add URLs with priority, change frequency, and last modification date. Submit the sitemap to Google Search Console to accelerate indexing of new content.",
    category: "SEO",
    keywords: ["sitemap generator", "xml sitemap creator", "generate sitemap online", "sitemap.xml generator", "google sitemap tool", "seo sitemap", "website sitemap builder", "submit sitemap google", "free sitemap generator"],
    slug: "sitemap-generator",
    howToSteps: [
      "Enter your website URLs one per line.",
      "Set the priority (0.0–1.0) and change frequency for each URL.",
      "Add the last modified date for pages you've updated recently.",
      "Download the sitemap.xml and upload it to your website root, then submit it in Google Search Console."
    ],
    faqs: [
      { q: "Why do I need an XML sitemap?", a: "An XML sitemap helps search engines discover all your pages, especially those not linked from your homepage. It's essential for large sites, new sites, or sites with many pages to ensure complete crawling and indexing." },
      { q: "How often should I update my sitemap?", a: "Update your sitemap whenever you add, remove, or significantly update pages. If you use a CMS like WordPress, plugins can auto-generate and update your sitemap." },
      { q: "How do I submit a sitemap to Google?", a: "Go to Google Search Console > Sitemaps > enter your sitemap URL (e.g., https://yourdomain.com/sitemap.xml) > click Submit." }
    ]
  },
  {
    id: "website-speed",
    name: "Website Speed Checker",
    description: "Analyze website loading speed and performance metrics online.",
    longDescription: "Our Website Speed Checker provides guidance on measuring and improving your website's loading speed, Core Web Vitals, and performance metrics. Fast loading websites rank higher in Google, have lower bounce rates, and convert more visitors. Learn how to use industry-standard tools like Google PageSpeed Insights for accurate measurements.",
    category: "SEO",
    keywords: ["website speed checker", "page speed test", "website performance test", "core web vitals", "google pagespeed", "loading speed analyzer", "website speed tool", "performance score", "free speed test tool"],
    slug: "website-speed",
    howToSteps: [
      "Enter your website URL in the input field.",
      "Click 'Check Speed' to start the analysis.",
      "Review performance metrics including load time and recommendations.",
      "Follow the suggestions to improve your website's speed score."
    ],
    faqs: [
      { q: "What is a good website loading speed?", a: "Google recommends pages load in under 2.5 seconds (LCP). Pages loading in under 1 second are considered excellent. Each second of delay can reduce conversions by 7%." },
      { q: "What are Core Web Vitals?", a: "Core Web Vitals are Google's set of specific factors measuring user experience: LCP (loading), INP (interactivity), and CLS (visual stability). They are a confirmed Google ranking factor since 2021." },
      { q: "What is the fastest way to improve website speed?", a: "The most impactful improvements are: compressing images, enabling browser caching, minifying CSS/JS, using a CDN, and reducing render-blocking resources." }
    ]
  },
  {
    id: "broken-link-checker",
    name: "Broken Link Checker",
    description: "Scan your website for broken links and 404 errors online.",
    longDescription: "Our Broken Link Checker guides you on scanning your website for broken links (404 errors), outdated URLs, and dead outbound links. Broken links hurt user experience, waste crawl budget, and signal low-quality content to search engines. Regular link audits are an essential part of technical SEO maintenance.",
    category: "SEO",
    keywords: ["broken link checker", "dead link finder", "404 link checker", "find broken links", "link validator online", "website link audit", "check dead links", "seo link checker", "free broken link checker"],
    slug: "broken-link-checker",
    howToSteps: [
      "Enter your website URL in the input field.",
      "Click 'Check Links' to start scanning for broken links.",
      "Review the list of broken links (404s) and redirects found.",
      "Fix or remove broken links to improve SEO and user experience."
    ],
    faqs: [
      { q: "How do broken links affect SEO?", a: "Broken links waste crawl budget (search engine bots spend time on dead pages), create poor user experiences, and can signal to Google that your site has low-quality or outdated content." },
      { q: "What causes broken links?", a: "Broken links are caused by: deleted pages, URL structure changes, typos in URLs, expired domains, or content moved without setting up redirects." },
      { q: "How often should I check for broken links?", a: "For active websites, check monthly. For large e-commerce sites, check weekly. Always check after major restructuring, CMS migrations, or URL changes." }
    ]
  },

  // ── Utility Tools ────────────────────────────────────────────────────────────
  {
    id: "slug-generator",
    name: "Slug Generator",
    description: "Convert text to URL-friendly slugs for blog posts and web pages online.",
    longDescription: "Our Slug Generator converts any title or text into clean, SEO-friendly URL slugs. It removes special characters, converts spaces to hyphens, lowercases all letters, and removes stop words optionally. Good URL slugs are short, descriptive, and keyword-rich — which helps both SEO and user comprehension.",
    category: "Utility",
    keywords: ["slug generator", "url slug", "create url slug", "text to slug", "seo url generator", "permalink generator", "url friendly text", "blog post slug", "free slug generator online"],
    slug: "slug-generator",
    howToSteps: [
      "Type or paste your title or text into the input field.",
      "The slug is generated instantly with hyphens and lowercase.",
      "Toggle stop word removal for a shorter, cleaner slug.",
      "Copy the generated URL slug for your blog post or webpage."
    ],
    faqs: [
      { q: "What is a URL slug?", a: "A URL slug is the part of a URL that identifies a specific page in a human-readable format. For example, in https://example.com/blog/my-first-post, the slug is my-first-post." },
      { q: "Why are slugs important for SEO?", a: "Descriptive, keyword-containing slugs tell search engines what the page is about, can improve rankings, and make URLs more clickable in search results." },
      { q: "Should I include stop words in slugs?", a: "Generally, no. Remove words like 'the', 'a', 'in', and 'of' from slugs to keep them shorter and more focused on keywords. E.g., 'the-best-guide-to-css' → 'best-guide-css'." }
    ]
  },
  {
    id: "word-counter",
    name: "Word Counter",
    description: "Count words, characters, sentences and paragraphs in your text online.",
    longDescription: "Our Word Counter provides instant statistics for any text — word count, character count (with and without spaces), sentence count, paragraph count, and estimated reading time. Ideal for writers meeting word count requirements, students checking essay length, and content marketers optimizing article length for SEO.",
    category: "Utility",
    keywords: ["word counter", "character counter", "word count tool", "text counter online", "count words online", "character count", "reading time calculator", "essay word counter", "free word counter tool"],
    slug: "word-counter",
    howToSteps: [
      "Paste or type your text into the input area.",
      "View real-time statistics: words, characters, sentences, and paragraphs.",
      "Check the estimated reading time for your content.",
      "Use the statistics to meet word count requirements or optimize content length."
    ],
    faqs: [
      { q: "What is the ideal blog post length for SEO?", a: "Research suggests 1,500–2,500 words is ideal for ranking in Google. Long-form content (2,000+ words) tends to rank higher because it covers topics more comprehensively." },
      { q: "Does character count include spaces?", a: "Our tool shows both: character count with spaces and without spaces, so you can use whichever metric is required (e.g., Twitter's 280-character limit counts spaces)." },
      { q: "How is reading time calculated?", a: "Reading time is estimated based on the average adult reading speed of 200–250 words per minute. It is shown as an approximate value." }
    ]
  },
  {
    id: "password-generator",
    name: "Password Generator",
    description: "Generate strong, secure random passwords online with custom length and options.",
    longDescription: "Our Password Generator creates cryptographically strong random passwords using your choice of uppercase letters, lowercase letters, numbers, and special symbols. Customize the length (up to 128 characters) and character sets to meet any security policy. Generated passwords are never transmitted over a network — they exist only in your browser.",
    category: "Utility",
    keywords: ["password generator", "random password generator", "strong password generator", "secure password maker", "complex password generator", "create strong password", "password creator online", "free password generator", "generate random password"],
    slug: "password-generator",
    howToSteps: [
      "Set your desired password length using the slider.",
      "Toggle character sets: uppercase, lowercase, numbers, symbols.",
      "Click 'Generate Password' to create a cryptographically random password.",
      "Copy the password and store it in a password manager."
    ],
    faqs: [
      { q: "How long should a password be?", a: "Security experts recommend at least 12 characters. For high-security accounts, use 16–20 characters. Each additional character exponentially increases the time to crack by brute force." },
      { q: "Are generated passwords truly random?", a: "Yes. Our generator uses the browser's Web Crypto API (crypto.getRandomValues) which produces cryptographically secure random numbers, not pseudo-random values." },
      { q: "Should I memorize generated passwords?", a: "No. Strong random passwords are designed to be unmemorizable. Always store them in a reputable password manager like Bitwarden, 1Password, or Dashlane." }
    ]
  },
  {
    id: "uuid-generator",
    name: "UUID Generator",
    description: "Generate random UUID v4 universally unique identifiers online.",
    longDescription: "Our UUID Generator creates RFC 4122 compliant UUID v4 (random) identifiers instantly. Generate one or bulk-generate hundreds of UUIDs at once. UUIDs are used as unique identifiers in databases (primary keys), distributed systems, session tokens, file names, and API resources. All generation happens client-side.",
    category: "Utility",
    keywords: ["uuid generator", "guid generator", "generate uuid online", "uuid v4", "random uuid", "unique id generator", "uuid maker", "bulk uuid generator", "free uuid generator online"],
    slug: "uuid-generator",
    howToSteps: [
      "Click 'Generate UUID' to create a single UUID v4.",
      "Or specify a quantity and click 'Generate Bulk' for multiple UUIDs.",
      "Copy individual UUIDs or copy all at once.",
      "Use the UUIDs as primary keys, tokens, or unique identifiers in your application."
    ],
    faqs: [
      { q: "What is a UUID?", a: "UUID (Universally Unique Identifier) is a 128-bit label standardized by RFC 4122. UUID v4 uses random numbers and has a 1-in-5.3×10^36 probability of collision — effectively unique for all practical purposes." },
      { q: "What is the difference between UUID and GUID?", a: "GUID (Globally Unique Identifier) is Microsoft's implementation of the UUID standard. They are functionally identical and interchangeable in most contexts." },
      { q: "When should I use UUIDs as database primary keys?", a: "Use UUIDs when you need IDs to be globally unique across distributed systems, when you can't rely on auto-increment sequences, or when you don't want to expose sequential IDs to users." }
    ]
  },
  {
    id: "text-case-converter",
    name: "Text Case Converter",
    description: "Convert text between uppercase, lowercase, title case and more online.",
    longDescription: "Our Text Case Converter transforms text between multiple case formats: UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, and CONSTANT_CASE. Essential for developers formatting variable names, writers standardizing titles, and anyone who needs quick text transformations.",
    category: "Utility",
    keywords: ["text case converter", "case converter online", "uppercase converter", "lowercase converter", "title case generator", "camelcase converter", "snake case converter", "kebab case generator", "free text case tool"],
    slug: "text-case-converter",
    howToSteps: [
      "Paste or type your text in the input area.",
      "Click the desired case format button (UPPER, lower, Title, camelCase, etc.).",
      "The converted text appears instantly.",
      "Copy the result for use in your code, document, or application."
    ],
    faqs: [
      { q: "What is the difference between camelCase and PascalCase?", a: "camelCase starts with a lowercase letter (myVariableName). PascalCase starts with an uppercase letter (MyClassName). Both capitalize the first letter of each subsequent word." },
      { q: "When should I use snake_case vs kebab-case?", a: "snake_case (words_joined_by_underscores) is common in Python, Ruby, and database column names. kebab-case (words-joined-by-hyphens) is common in URLs, CSS class names, and HTML attributes." },
      { q: "What is sentence case?", a: "Sentence case capitalizes only the first word of a sentence (and proper nouns). Example: 'the quick brown fox' → 'The quick brown fox'." }
    ]
  },
  {
    id: "qr-code",
    name: "QR Code Generator",
    description: "Generate QR codes for URLs, text, and data online. Download as PNG.",
    longDescription: "Our QR Code Generator creates scannable QR codes for URLs, plain text, email addresses, phone numbers, Wi-Fi credentials, and vCards. Customize size and error correction level. Download as a high-resolution PNG for print, presentations, business cards, or product packaging. Completely free and no sign-up required.",
    category: "Utility",
    keywords: ["qr code generator", "free qr code maker", "create qr code online", "qr code for url", "qr code download", "custom qr code", "qr code png", "scan qr code", "online qr code generator"],
    slug: "qr-code",
    howToSteps: [
      "Enter your URL, text, email, or other data in the input field.",
      "Adjust the QR code size and error correction level as needed.",
      "Preview the generated QR code instantly.",
      "Click 'Download PNG' to save the QR code for print or digital use."
    ],
    faqs: [
      { q: "What types of data can a QR code store?", a: "QR codes can store URLs, plain text, email addresses, phone numbers, SMS messages, Wi-Fi credentials (SSID + password), vCard contact info, and location coordinates." },
      { q: "What is error correction in QR codes?", a: "Error correction allows QR codes to be scanned even when partially damaged or obscured. Higher error correction levels (Q, H) make the code more robust but also larger and denser." },
      { q: "What is the maximum amount of data a QR code can store?", a: "A QR code can store up to 7,089 numeric characters or 4,296 alphanumeric characters. For URLs, keep them short (under 300 characters) for best scannability." }
    ]
  },
  {
    id: "password-strength",
    name: "Password Strength Checker",
    description: "Check the strength and security of your passwords online.",
    longDescription: "Our Password Strength Checker evaluates your password against industry-standard criteria — length, complexity, character variety, and common pattern detection — and provides a strength score from Weak to Very Strong. It also estimates crack time and suggests specific improvements to make your password more secure.",
    category: "Utility",
    keywords: ["password strength checker", "how strong is my password", "password security test", "password analyzer", "check password strength", "password meter online", "secure password checker", "password strength tool", "free password checker"],
    slug: "password-strength",
    howToSteps: [
      "Type your password into the input field (it's never sent anywhere).",
      "View the strength meter and score update in real-time.",
      "Read the detailed feedback on what makes it strong or weak.",
      "Follow the suggestions to improve your password strength."
    ],
    faqs: [
      { q: "What makes a password strong?", a: "A strong password is at least 12 characters long, uses a mix of uppercase letters, lowercase letters, numbers, and symbols, avoids dictionary words, and doesn't contain personal information." },
      { q: "Is my password sent to your servers?", a: "No. Password checking happens entirely in your browser using JavaScript. Your password is never transmitted over the internet or stored anywhere." },
      { q: "What is a dictionary attack?", a: "A dictionary attack is a brute-force technique where attackers try common words, phrases, and password patterns. Passwords based on dictionary words (even with number substitutions like p@ssw0rd) are vulnerable." }
    ]
  },
  {
    id: "random-number",
    name: "Random Number Generator",
    description: "Generate random numbers within a custom range online.",
    longDescription: "Our Random Number Generator produces cryptographically random numbers within any range you specify. Generate single numbers, multiple numbers at once, or sequences without repetition. Perfect for dice rolls, lottery picks, statistical sampling, security tokens, game mechanics, and any situation requiring unbiased random selection.",
    category: "Utility",
    keywords: ["random number generator", "random number picker", "generate random number online", "random number between", "number randomizer", "dice roller online", "lottery number generator", "random number tool free", "pick random number"],
    slug: "random-number",
    howToSteps: [
      "Set your minimum and maximum values for the range.",
      "Choose how many random numbers to generate.",
      "Optionally enable 'no repeats' for unique numbers only.",
      "Click 'Generate' to produce your random numbers."
    ],
    faqs: [
      { q: "Are the numbers truly random?", a: "Yes. Our generator uses the Web Crypto API (crypto.getRandomValues) which produces cryptographically secure random numbers suitable for security-sensitive applications." },
      { q: "Can I generate random numbers without repetition?", a: "Yes. Enable the 'No Repeats' option to generate a set of unique numbers, like picking lottery numbers or shuffling a list." },
      { q: "What is the difference between random and pseudorandom numbers?", a: "True random numbers come from physical phenomena (or cryptographic entropy). Pseudorandom numbers are computed from a seed value. Our tool uses cryptographic randomness via the browser's Crypto API." }
    ]
  },
  {
    id: "hash-generator",
    name: "Hash Generator",
    description: "Generate MD5, SHA1, SHA256 and SHA512 hashes from text online.",
    longDescription: "Our Hash Generator computes cryptographic hashes (MD5, SHA-1, SHA-256, SHA-512) from any text string instantly. Use hashes for verifying file integrity, storing passwords securely, comparing data fingerprints, or understanding hash functions in security contexts. All computations happen client-side — your data is never sent to a server.",
    category: "Utility",
    keywords: ["hash generator", "md5 generator", "sha256 generator", "sha1 hash", "sha512 hash", "text to hash", "hash calculator online", "checksum generator", "free hash generator tool"],
    slug: "hash-generator",
    howToSteps: [
      "Type or paste the text you want to hash into the input area.",
      "View all hash outputs (MD5, SHA-1, SHA-256, SHA-512) simultaneously.",
      "Copy the hash value in your preferred algorithm.",
      "Use the hash for integrity verification or storing passwords."
    ],
    faqs: [
      { q: "What is a cryptographic hash?", a: "A cryptographic hash function takes an input of any size and produces a fixed-length output (the hash/digest). The same input always produces the same hash, but changing even one character produces a completely different hash." },
      { q: "Is MD5 still secure?", a: "MD5 is NOT secure for cryptographic purposes. It is vulnerable to collision attacks and should not be used for passwords or security-critical applications. Use SHA-256 or SHA-512 instead." },
      { q: "Can a hash be reversed to get the original text?", a: "No. Hash functions are one-way: you cannot reverse a hash to find the original input. However, simple/common inputs can be found via rainbow table lookups, which is why passwords should be salted before hashing." }
    ]
  },
  {
    id: "lorem-ipsum",
    name: "Lorem Ipsum Generator",
    description: "Generate Lorem Ipsum placeholder text for your designs and mockups online.",
    longDescription: "Our Lorem Ipsum Generator creates placeholder text for UI mockups, website prototypes, print layouts, and design presentations. Generate any number of words, sentences, or paragraphs with one click. Choose classic Lorem Ipsum or random variations. Copy as plain text or HTML paragraph tags.",
    category: "Utility",
    keywords: ["lorem ipsum generator", "placeholder text generator", "dummy text generator", "lipsum generator", "filler text", "lorem ipsum online", "generate dummy text", "design placeholder text", "free lorem ipsum tool"],
    slug: "lorem-ipsum",
    howToSteps: [
      "Select the output type: words, sentences, or paragraphs.",
      "Set the quantity you need.",
      "Click 'Generate' to create the placeholder text.",
      "Copy the text or HTML version for your design mockup."
    ],
    faqs: [
      { q: "What is Lorem Ipsum text?", a: "Lorem Ipsum is scrambled Latin text derived from Cicero's 'de Finibus Bonorum et Malorum' (45 BC). It has been used as standard placeholder text in typesetting and design since the 1500s." },
      { q: "Why use Lorem Ipsum instead of real text?", a: "Placeholder text lets designers focus on visual layout and typography without being distracted by actual content. It also prevents clients from commenting on copy during the design phase." },
      { q: "Can I generate HTML paragraph tags?", a: "Yes. Our generator can output the Lorem Ipsum text wrapped in <p> tags so you can paste it directly into an HTML file." }
    ]
  },
  {
    id: "text-diff",
    name: "Text Diff Checker",
    description: "Compare two texts and highlight the differences online.",
    longDescription: "Our Text Diff Checker compares two versions of text side-by-side and highlights exactly what was added, removed, or changed. Useful for comparing document revisions, code changes without a version control system, proofreading edits, and finding differences between two similar strings. Differences are highlighted line-by-line or character-by-character.",
    category: "Utility",
    keywords: ["text diff checker", "compare two texts online", "text comparison tool", "find text differences", "diff tool online", "document comparison", "text changes highlighter", "online diff checker free", "string comparison tool"],
    slug: "text-diff",
    howToSteps: [
      "Paste the original text into the left panel.",
      "Paste the modified text into the right panel.",
      "Click 'Compare' to highlight the differences.",
      "Review additions (green), deletions (red), and unchanged text."
    ],
    faqs: [
      { q: "What does a diff checker do?", a: "A diff checker compares two pieces of text and shows the differences between them — specifically which lines or characters were added, removed, or changed." },
      { q: "Is this useful for comparing code?", a: "Yes. For quick comparisons without a version control system, our diff checker works well for HTML, CSS, JavaScript, JSON, and any plain text file." },
      { q: "Can I compare large documents?", a: "Yes. Our tool handles large text comparisons efficiently in the browser. For very large files (10,000+ lines), performance may slow slightly depending on your device." }
    ]
  },
  {
    id: "markdown-to-html",
    name: "Markdown to HTML",
    description: "Convert Markdown text to HTML code online with live preview.",
    longDescription: "Our Markdown to HTML Converter transforms Markdown syntax into clean HTML code with a live preview. Supports all standard Markdown (headings, bold, italic, lists, links, images, code blocks, tables) and GitHub Flavored Markdown (GFM). Perfect for writing blog posts, README files, and documentation that needs to be converted to HTML.",
    category: "Utility",
    keywords: ["markdown to html converter", "md to html", "convert markdown online", "markdown preview", "markdown parser", "github markdown", "markdown editor online", "markdown html generator", "free markdown converter"],
    slug: "markdown-to-html",
    howToSteps: [
      "Type or paste your Markdown content into the left editor.",
      "See the rendered HTML preview update live on the right.",
      "Click 'Copy HTML' to get the generated HTML code.",
      "Paste the HTML into your website, blog, or email template."
    ],
    faqs: [
      { q: "What Markdown syntax is supported?", a: "We support all CommonMark syntax: headings (#), bold (**), italic (*), lists (- or 1.), links ([text](url)), images, code blocks (```), blockquotes (>), and horizontal rules (---). Tables (GFM) are also supported." },
      { q: "What is the difference between Markdown and HTML?", a: "Markdown is a lightweight markup language that converts to HTML. It's designed to be readable in plain text format, making it popular for documentation, README files, and blog content." },
      { q: "Can I use the output directly in a website?", a: "Yes. The generated HTML is clean and valid, ready to paste directly into your website's content area. You may want to wrap it in a container div with appropriate CSS styling." }
    ]
  },
  {
    id: "random-token",
    name: "Random Token Generator",
    description: "Generate secure random tokens and API keys online.",
    longDescription: "Our Random Token Generator creates cryptographically secure random tokens for API keys, session tokens, CSRF tokens, OAuth secrets, and other security-sensitive identifiers. Choose token length, character set (hex, alphanumeric, base64), and generate single or bulk tokens. All generation uses the Web Crypto API for true randomness.",
    category: "Utility",
    keywords: ["random token generator", "api key generator", "secure token generator", "generate api key online", "random secret key", "csrf token generator", "oauth token generator", "hex token generator", "free random token tool"],
    slug: "random-token",
    howToSteps: [
      "Choose your token format: hex, alphanumeric, or base64.",
      "Set the token length (number of characters or bytes).",
      "Click 'Generate Token' for a cryptographically secure token.",
      "Copy and use the token as your API key, session secret, or CSRF token."
    ],
    faqs: [
      { q: "What makes a token cryptographically secure?", a: "A cryptographically secure token uses high-quality entropy from the operating system (via the Web Crypto API) to ensure the output is unpredictable and cannot be guessed or brute-forced." },
      { q: "What is the difference between a token and a password?", a: "Passwords are chosen by humans and often memorable but weaker. Tokens are machine-generated, fully random strings designed for machine-to-machine authentication — they're much stronger but not human-memorable." },
      { q: "How long should an API key or token be?", a: "For API keys and session tokens, 32 bytes (64 hex characters) provides 256-bit security, which is the standard for modern applications. CSRF tokens typically use 16–32 bytes." }
    ]
  },
];

export const CATEGORIES = ["All", "Code", "CSS", "Data", "SEO", "Utility"] as const;
export type Category = typeof CATEGORIES[number];

export function getToolBySlug(slug: string): Tool | undefined {
  return TOOLS.find(t => t.slug === slug);
}
