console.log("[Google AI Cleaner] Script loaded.");

let maxMessagesLimit = 12;

chrome.storage.local.get({ maxMessages: 12 }, (data) => {
    maxMessagesLimit = data.maxMessages;
    cleanDOM();
});

chrome.storage.onChanged.addListener((changes) => {
    if (changes.maxMessages) {
        maxMessagesLimit = changes.maxMessages.newValue;
        cleanDOM();
    }
});

function cleanDOM() {
    const turns = document.querySelectorAll('div[data-scope-id="turn"]');

    if (turns.length > maxMessagesLimit) {
        const toRemoveCount = turns.length - maxMessagesLimit;
        for (let i = 0; i < toRemoveCount; i++) {
            if (turns[i]) {
                const fullTurn = turns[i].closest('div[jsname="RH7zg"]');
                if (fullTurn) {
                    fullTurn.remove();
                } else {
                    turns[i].remove();
                }
            }
        }
        console.log(`[Google AI Cleaner] Removed blocks: ${toRemoveCount}`);
    }
}

setInterval(cleanDOM, 1500);
