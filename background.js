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

const PAGE_DNR_PATTERNS = {
    home: [
        '|https://www.youtube.com/|',
        '|https://youtube.com/|',
        'https://www.youtube.com/?*'
    ],
    shorts: ['*://www.youtube.com/shorts*'],
    subscriptions: ['*://www.youtube.com/feed/subscriptions*'],
    history: ['*://www.youtube.com/feed/history*'],
    watchLater: ['*://www.youtube.com/playlist?list=WL*'],
    playables: ['*://www.youtube.com/playables*'],
    trending: ['*://www.youtube.com/feed/trending*'],
    music: ['*://www.youtube.com/channel/UC-9-kyTW8ZkZNDHQJ6FgpwQ*'],
    gaming: ['*://www.youtube.com/gaming*'],
    movies: ['*://www.youtube.com/feed/storefront*'],
    live: [
        '*://www.youtube.com/live*',
        '*://www.youtube.com/channel/UC4R8DWoMoI7CAwX8_LjQHig*'
    ],
    sports: ['*://www.youtube.com/channel/UCEgdi0XIXXZ-qJOFPf4JSKw*'],
    podcasts: ['*://www.youtube.com/podcasts*']
};

// Optional: set a 1-question uninstall survey URL (e.g. Google Form) when ready.
const UNINSTALL_FEEDBACK_URL = '';

let ruleUpdateQueue = Promise.resolve();

function getRedirectURL(defaultPage) {
    return PAGE_REDIRECT_URLS[defaultPage] || PAGE_REDIRECT_URLS.home;
}

function updateDynamicRules() {
    ruleUpdateQueue = ruleUpdateQueue.then(applyDynamicRules, applyDynamicRules);
    return ruleUpdateQueue;
}

async function applyDynamicRules() {
    try {
        const { blockedPages = {}, defaultPage = 'home' } = await chrome.storage.sync.get([
            'blockedPages',
            'defaultPage'
        ]);

        const redirectUrl = getRedirectURL(defaultPage);
        const addRules = [];
        let ruleId = 1;

        for (const [page, patterns] of Object.entries(PAGE_DNR_PATTERNS)) {
            if (page === defaultPage) continue;

            const shouldBlock =
                page === 'home'
                    ? Boolean(blockedPages.home || defaultPage !== 'home')
                    : Boolean(blockedPages[page]);

            if (!shouldBlock) continue;

            for (const urlPattern of patterns) {
                addRules.push({
                    id: ruleId++,
                    priority: 1,
                    action: {
                        type: 'redirect',
                        redirect: { url: redirectUrl }
                    },
                    condition: {
                        urlFilter: urlPattern,
                        resourceTypes: ['main_frame']
                    }
                });
            }
        }

        const existingRules = await chrome.declarativeNetRequest.getDynamicRules();
        const removeRuleIds = existingRules.map((rule) => rule.id);

        await chrome.declarativeNetRequest.updateDynamicRules({
            removeRuleIds,
            addRules
        });
    } catch (err) {
        console.error('Error updating dynamic rules:', err);
    }
}

chrome.runtime.onInstalled.addListener(async () => {
    try {
        const { installedAt } = await chrome.storage.local.get('installedAt');
        if (!installedAt) {
            await chrome.storage.local.set({ installedAt: Date.now() });
        }

        if (UNINSTALL_FEEDBACK_URL) {
            await chrome.runtime.setUninstallURL(UNINSTALL_FEEDBACK_URL);
        }
    } catch (err) {
        console.error('Error during onInstalled setup:', err);
    }

    await updateDynamicRules();
});

chrome.runtime.onStartup.addListener(async () => {
    await updateDynamicRules();
});

chrome.storage.onChanged.addListener(async (changes, areaName) => {
    if (areaName === 'sync' && (changes.blockedPages || changes.defaultPage)) {
        await updateDynamicRules();
    }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request && request.type === 'settingsChanged') {
        (async () => {
            await updateDynamicRules();
            sendResponse({ ok: true });
        })();
        return true;
    }
    return false;
});
