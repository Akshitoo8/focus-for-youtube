const FOURTEEN_DAYS_MS = 14 * 24 * 60 * 60 * 1000;

document.addEventListener('DOMContentLoaded', async () => {
    const collapsibles = document.querySelectorAll('.collapsible');
    collapsibles.forEach((collapsible) => {
        collapsible.addEventListener('click', function () {
            this.classList.toggle('active');
            const content = this.nextElementSibling;
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    const themeToggle = document.getElementById('themeToggle');
    const blockedCheckboxes = document.querySelectorAll('#blockedPagesGroup input[type="checkbox"]');
    const hiddenCheckboxes = document.querySelectorAll('#hiddenElementsGroup input[type="checkbox"]');
    const defaultPageSelect = document.getElementById('defaultPage');
    const logoRedirectCheckbox = document.getElementById('logoRedirect');
    const messageDiv = document.getElementById('message');
    const reviewBanner = document.getElementById('reviewBanner');
    const reviewLink = document.getElementById('reviewLink');
    const dismissReviewBtn = document.getElementById('dismissReview');
    let timeoutId = null;

    function showTemporaryMessage(text) {
        messageDiv.textContent = text;
        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            messageDiv.textContent = '';
            timeoutId = null;
        }, 2000);
    }

    function updateDefaultPageOptions(blockedPages) {
        const options = defaultPageSelect.options;
        for (let i = 0; i < options.length; i++) {
            options[i].disabled = Boolean(blockedPages[options[i].value]);
        }
    }

    function disableCheckboxForDefaultPage() {
        const defaultPage = defaultPageSelect.value;
        blockedCheckboxes.forEach((checkbox) => {
            if (checkbox.id === defaultPage) {
                checkbox.checked = false;
            }
        });
    }

    async function saveSettings() {
        const blockedPages = {};
        blockedCheckboxes.forEach((cb) => {
            blockedPages[cb.id] = cb.checked;
        });

        const hiddenElements = {};
        hiddenCheckboxes.forEach((cb) => {
            hiddenElements[cb.id] = cb.checked;
        });

        const defaultPage = defaultPageSelect.value;
        const logoRedirect = logoRedirectCheckbox.checked;

        await chrome.storage.sync.set({
            blockedPages,
            hiddenElements,
            defaultPage,
            logoRedirect
        });

        updateDefaultPageOptions(blockedPages);
        disableCheckboxForDefaultPage();
        try {
            await chrome.runtime.sendMessage({ type: 'settingsChanged' });
        } catch {
            // Service worker may wake asynchronously via storage.onChanged
        }
    }

    // Load theme & settings
    try {
        const syncData = await chrome.storage.sync.get([
            'theme',
            'blockedPages',
            'hiddenElements',
            'defaultPage',
            'logoRedirect'
        ]);

        const theme = syncData.theme || 'light';
        document.body.classList.remove('light-mode', 'dark-mode');
        document.body.classList.add(`${theme}-mode`);
        themeToggle.checked = theme === 'dark';

        const blockedPages = syncData.blockedPages || {};
        blockedCheckboxes.forEach((checkbox) => {
            checkbox.checked = Boolean(blockedPages[checkbox.id]);
        });

        const hiddenElements = syncData.hiddenElements || {};
        hiddenCheckboxes.forEach((checkbox) => {
            checkbox.checked = Boolean(hiddenElements[checkbox.id]);
        });

        defaultPageSelect.value = syncData.defaultPage || 'home';
        logoRedirectCheckbox.checked = Boolean(syncData.logoRedirect);
        updateDefaultPageOptions(blockedPages);
        disableCheckboxForDefaultPage();
    } catch (err) {
        console.error('Error loading popup settings:', err);
    }

    // Show 14-day review prompt if eligible
    try {
        const { installedAt, reviewPromptDismissed } = await chrome.storage.local.get([
            'installedAt',
            'reviewPromptDismissed'
        ]);
        if (!reviewPromptDismissed && installedAt && Date.now() - installedAt >= FOURTEEN_DAYS_MS) {
            reviewBanner.hidden = false;
        }
    } catch (err) {
        console.error('Error checking review banner state:', err);
    }

    async function dismissReviewBanner() {
        reviewBanner.hidden = true;
        await chrome.storage.local.set({ reviewPromptDismissed: true });
    }

    reviewLink.addEventListener('click', dismissReviewBanner);
    dismissReviewBtn.addEventListener('click', dismissReviewBanner);

    themeToggle.addEventListener('change', async function () {
        const theme = this.checked ? 'dark' : 'light';
        document.body.classList.remove('light-mode', 'dark-mode');
        document.body.classList.add(`${theme}-mode`);
        await chrome.storage.sync.set({ theme });
    });

    blockedCheckboxes.forEach((checkbox) => {
        checkbox.addEventListener('change', async function (event) {
            if (this.id === defaultPageSelect.value) {
                event.preventDefault();
                this.checked = false;
                showTemporaryMessage('Cannot block the default page!');
                return;
            }
            await saveSettings();
        });
    });

    hiddenCheckboxes.forEach((checkbox) => {
        checkbox.addEventListener('change', saveSettings);
    });

    logoRedirectCheckbox.addEventListener('change', saveSettings);

    defaultPageSelect.addEventListener('change', async () => {
        disableCheckboxForDefaultPage();
        await saveSettings();
    });
});
