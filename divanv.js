/**
 * divanv.js - Shared JavaScript for divanv.com projects
 * https://divanv.com/theme/
 *
 * Features:
 * - Code copy buttons
 * - Mermaid diagram rendering (if mermaid.js is loaded)
 */

(function () {
    'use strict';

    // ==========================================================================
    // Mermaid Support
    // ==========================================================================

    function getMermaidTheme() {
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'default';
    }

    function getMermaidFontFamily() {
        if (!window.getComputedStyle || !document.body) {
            return undefined;
        }
        return window.getComputedStyle(document.body).fontFamily;
    }

    function getMermaidColor() {
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
            ? '#ffffff'
            : '#000000';
    }

    function initMermaid() {
        if (!window.mermaid) {
            return;
        }

        // Convert code blocks to mermaid containers
        document.querySelectorAll('pre > code.language-mermaid').forEach(function (code) {
            var container = document.createElement('div');
            container.className = 'mermaid';
            container.textContent = code.textContent || '';
            var pre = code.parentElement;
            if (pre) {
                pre.replaceWith(container);
            }
        });

        // Initialize mermaid with theme-aware settings
        var color = getMermaidColor();
        window.mermaid.initialize({
            startOnLoad: false,
            theme: 'base',
            themeVariables: {
                fontFamily: getMermaidFontFamily(),
                primaryBorderColor: color,
                lineColor: color,
                primaryTextColor: color,
                primaryColor: 'transparent',
                secondaryColor: 'transparent',
                tertiaryColor: 'transparent',
                clusterBkg: 'transparent',
                clusterBorder: color,
                edgeLabelBackground: 'transparent'
            }
        });

        window.mermaid.run({ querySelector: '.mermaid' });
    }

    // ==========================================================================
    // KaTeX Support
    // ==========================================================================

    function initKatex() {
        if (!window.renderMathInElement || !window.katex) {
            return;
        }

        window.renderMathInElement(document.body, {
            delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false }
            ]
        });
    }

    // ==========================================================================
    // Code Copy Buttons
    // ==========================================================================

    function initCopyButtons() {
        document.querySelectorAll('pre').forEach(function (pre) {
            // Skip mermaid blocks
            var mermaidCode = pre.querySelector('code.language-mermaid');
            if (mermaidCode) {
                return;
            }

            // Skip if already has a copy button
            if (pre.querySelector('.copy-button')) {
                return;
            }

            var button = document.createElement('button');
            button.className = 'copy-button';
            button.textContent = 'Copy';
            button.type = 'button';

            button.addEventListener('click', function () {
                var codeEl = pre.querySelector('code');
                var text = codeEl ? codeEl.textContent : pre.textContent;

                navigator.clipboard.writeText(text).then(function () {
                    button.textContent = 'Copied!';
                    setTimeout(function () {
                        button.textContent = 'Copy';
                    }, 2000);
                }).catch(function () {
                    button.textContent = 'Failed';
                    setTimeout(function () {
                        button.textContent = 'Copy';
                    }, 2000);
                });
            });

            pre.style.position = 'relative';
            pre.appendChild(button);
        });
    }

    // ==========================================================================
    // Theme Change Handler
    // ==========================================================================

    function onThemeChange() {
        // Reload page on theme change to reinitialize mermaid with correct colors
        if (window.mermaid) {
            location.reload();
        }
    }

    function initThemeListener() {
        if (!window.matchMedia) {
            return;
        }

        var mq = window.matchMedia('(prefers-color-scheme: dark)');
        if (mq.addEventListener) {
            mq.addEventListener('change', onThemeChange);
        } else if (mq.addListener) {
            mq.addListener(onThemeChange);
        }
    }

    // ==========================================================================
    // Initialize
    // ==========================================================================

    function init() {
        initMermaid();
        initKatex();
        initCopyButtons();
        initThemeListener();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
}());
