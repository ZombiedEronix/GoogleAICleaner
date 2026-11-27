document.addEventListener('DOMContentLoaded', () => {
    chrome.storage.local.get({ maxMessages: 12, centerChat: true, chatWidth: 58 }, (items) => {
        document.getElementById('maxMessages').value = items.maxMessages;
        document.getElementById('centerChat').checked = items.centerChat;
        document.getElementById('chatWidth').value = items.chatWidth;
    });
});

document.getElementById('saveBtn').addEventListener('click', () => {
    const maxMessages = parseInt(document.getElementById('maxMessages').value, 10) || 12;
    const centerChat = document.getElementById('centerChat').checked;
    const chatWidth = parseInt(document.getElementById('chatWidth').value, 10) || 58;

    chrome.storage.local.set({ maxMessages, centerChat, chatWidth }, () => {
        const status = document.getElementById('statusText');
        status.textContent = 'Сохранено!';
        setTimeout(() => { status.textContent = ''; }, 1200);
    });
});
