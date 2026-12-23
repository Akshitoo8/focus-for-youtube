const PAGE_REDIRECT_URLS = {
    home: 'https://www.youtube.com/',
    subscriptions: 'https://www.youtube.com/feed/subscriptions',
    history: 'https://www.youtube.com/feed/history',
    watchLater: 'https://www.youtube.com/playlist?list=WL',
    playables: 'https://www.youtube.com/playables',
    trending: 'https://www.youtube.com/feed/trending',
    music: 'https://www.youtube.com/channel/UC-9-kyTW8ZkZNDHQJ6FgpwQ',
    gaming: 'https://www.youtube.com/gaming',
    movies: 'https://www.youtube.com/feed/storefront',
    live: 'https://www.youtube.com/live',
    sports: 'https://www.youtube.com/channel/UCEgdi0XIXXZ-qJOFPf4JSKw',
    podcasts: 'https://www.youtube.com/podcasts'
};

const PAGE_MATCHERS = {
    home: (url) => {
        try {
            const parsed = new URL(url);
            return (parsed.hostname === 'www.youtube.com' || parsed.hostname === 'youtube.com') &&
                (parsed.pathname === '/' || parsed.pathname === '');
        } catch {
            return false;
        }
    },
    shorts: (url) => url.includes('/shorts'),
    subscriptions: (url) => url.includes('/feed/subscriptions'),
    history: (url) => url.includes('/feed/history'),
    watchLater: (url) => url.includes('/playlist?list=WL'),
    playables: (url) => url.includes('/playables'),
    trending: (url) => url.includes('/feed/trending'),
    music: (url) => url.includes('UC-9-kyTW8ZkZNDHQJ6FgpwQ'),
    gaming: (url) => url.includes('/gaming'),
    movies: (url) => url.includes('/feed/storefront'),
    live: (url) => url.includes('/live') || url.includes('UC4R8DWoMoI7CAwX8_LjQHig'),
    sports: (url) => url.includes('UCEgdi0XIXXZ-qJOFPf4JSKw'),
    podcasts: (url) => url.includes('/podcasts')
};

const BLOCK_ATTR_MAP = {
    home: 'data-ffyt-block-home',
    shorts: 'data-ffyt-block-shorts',
    subscriptions: 'data-ffyt-block-subscriptions',
    history: 'data-ffyt-block-history',
    watchLater: 'data-ffyt-block-watch-later',
    playables: 'data-ffyt-block-playables',
    trending: 'data-ffyt-block-trending',
    music: 'data-ffyt-block-music',
    gaming: 'data-ffyt-block-gaming',
    movies: 'data-ffyt-block-movies',
    live: 'data-ffyt-block-live',
    sports: 'data-ffyt-block-sports',
    podcasts: 'data-ffyt-block-podcasts'
};

const HIDE_ATTR_MAP = {
    homeFeed: 'data-ffyt-hide-home-feed',
    recommendations: 'data-ffyt-hide-recommendations',
    comments: 'data-ffyt-hide-comments',
    endScreens: 'data-ffyt-hide-end-screens'
};

let currentSettings = {
    blockedPages: {},
    hiddenElements: {},
    defaultPage: 'home',
    logoRedirect: false
};

let rafScheduled = false;

function getRedirectURL(defaultPage) {
    return PAGE_REDIRECT_URLS[defaultPage] || PAGE_REDIRECT_URLS.home;
}

function setToggleAttr(root, attr, enabled) {
    if (enabled) {
        root.setAttribute(attr, '1');
    } else {
        root.removeAttribute(attr);
    }
}

function applyBodyAttributes(settings) {
    const root = document.documentElement;
    if (!root) return;

    const blockedPages = settings.blockedPages || {};
    const hiddenElements = settings.hiddenElements || {};

    for (const [page, attr] of Object.entries(BLOCK_ATTR_MAP)) {
        setToggleAttr(root, attr, Boolean(blockedPages[page]));
    }

    for (const [key, attr] of Object.entries(HIDE_ATTR_MAP)) {
        setToggleAttr(root, attr, Boolean(hiddenElements[key]));
    }

    setToggleAttr(
        root,
        'data-ffyt-hide-shorts',
        Boolean(hiddenElements.shortsInSearch || blockedPages.shorts)
    );
}

function checkURLAndRedirect(settings) {
    const currentURL = window.location.href;
    const blockedPages = settings.blockedPages || {};
    const defaultPage = settings.defaultPage || 'home';

    const defaultMatcher = PAGE_MATCHERS[defaultPage];
    if (defaultMatcher && defaultMatcher(currentURL)) {
        return;
    }

    for (const [page, matcher] of Object.entries(PAGE_MATCHERS)) {
        if (page === defaultPage) continue;

        const isBlocked =
            page === 'home'
                ? Boolean(blockedPages.home || defaultPage !== 'home')
                : Boolean(blockedPages[page]);

        if (isBlocked && matcher(currentURL)) {
            window.location.replace(getRedirectURL(defaultPage));
            return;
        }
    }
}

function handleLogoRedirection(settings) {
    const logos = document.querySelectorAll('a#logo');
    if (!logos.length) return;

    const blockedPages = settings.blockedPages || {};
    const defaultPage = settings.defaultPage || 'home';
    const shouldRedirect = Boolean(
        settings.logoRedirect || blockedPages.home || defaultPage !== 'home'
    );
    const targetUrl = getRedirectURL(defaultPage);

    logos.forEach((logoElement) => {
        if (logoElement._ffytClickHandler) {
            logoElement.removeEventListener('click', logoElement._ffytClickHandler, true);
            logoElement._ffytClickHandler = null;
        }

        if (shouldRedirect) {
            logoElement.href = targetUrl;
            const handler = (event) => {
                event.preventDefault();
                event.stopPropagation();
                window.location.replace(targetUrl);
            };
            logoElement._ffytClickHandler = handler;
            logoElement.addEventListener('click', handler, true);
        } else {
            logoElement.href = '/';
        }
    });
}

function syncDynamicShelfTags(settings) {
    const blockedPages = settings.blockedPages || {};
    const hiddenElements = settings.hiddenElements || {};
    const hideShorts = Boolean(hiddenElements.shortsInSearch || blockedPages.shorts);
    const hidePlayables = Boolean(blockedPages.playables);

    const sections = document.querySelectorAll('ytd-rich-section-renderer, ytd-rich-shelf-renderer');
    sections.forEach((section) => {
        const titleEl = section.querySelector('#title, #title-text, .title');
        const titleText = titleEl ? titleEl.textContent.trim().toLowerCase() : '';

        if (titleText === 'shorts' || section.querySelector('a[href^="/shorts"], a[href*="/shorts/"]')) {
            if (hideShorts) {
                section.setAttribute('data-ffyt-hidden', 'shorts');
            } else if (section.getAttribute('data-ffyt-hidden') === 'shorts') {
                section.removeAttribute('data-ffyt-hidden');
            }
            return;
        }

        if (titleText.includes('playables') || section.querySelector('a[href*="/playables"]')) {
            if (hidePlayables) {
                section.setAttribute('data-ffyt-hidden', 'playables');
            } else if (section.getAttribute('data-ffyt-hidden') === 'playables') {
                section.removeAttribute('data-ffyt-hidden');
            }
        }
    });
}

function runDomPass() {
    handleLogoRedirection(currentSettings);
    syncDynamicShelfTags(currentSettings);
}

function scheduleDomPass() {
    if (rafScheduled) return;
    rafScheduled = true;
    requestAnimationFrame(() => {
        rafScheduled = false;
        runDomPass();
    });
}

function attachObserver() {
    const target = document.querySelector('ytd-app') || document.body;
    if (!target) {
        window.addEventListener('DOMContentLoaded', attachObserver, { once: true });
        return;
    }

    const observer = new MutationObserver(() => {
        scheduleDomPass();
    });

    observer.observe(target, {
        childList: true,
        subtree: true
    });

    runDomPass();
}

async function init() {
    try {
        const data = await chrome.storage.sync.get([
            'blockedPages',
            'hiddenElements',
            'defaultPage',
            'logoRedirect'
        ]);
        currentSettings = {
            blockedPages: data.blockedPages || {},
            hiddenElements: data.hiddenElements || {},
            defaultPage: data.defaultPage || 'home',
            logoRedirect: Boolean(data.logoRedirect)
        };
    } catch (err) {
        console.error('Error loading Focus for YouTube settings:', err);
    }

    applyBodyAttributes(currentSettings);
    checkURLAndRedirect(currentSettings);
    attachObserver();
}

window.addEventListener('yt-navigate-start', () => {
    checkURLAndRedirect(currentSettings);
});

window.addEventListener('yt-navigate-finish', () => {
    checkURLAndRedirect(currentSettings);
    scheduleDomPass();
});

window.addEventListener('popstate', () => {
    checkURLAndRedirect(currentSettings);
});

chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'sync') return;

    if (changes.blockedPages) {
        currentSettings.blockedPages = changes.blockedPages.newValue || {};
    }
    if (changes.hiddenElements) {
        currentSettings.hiddenElements = changes.hiddenElements.newValue || {};
    }
    if (changes.defaultPage) {
        currentSettings.defaultPage = changes.defaultPage.newValue || 'home';
    }
    if (changes.logoRedirect) {
        currentSettings.logoRedirect = Boolean(changes.logoRedirect.newValue);
    }

    applyBodyAttributes(currentSettings);
    checkURLAndRedirect(currentSettings);
    runDomPass();
});

init();
