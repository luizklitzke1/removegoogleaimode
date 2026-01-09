const spans = document.querySelectorAll('span');

spans.forEach(span => {
if (span.textContent.trim() === 'AI Mode') {
    const listItem = span.closest('[role="listitem"]');
    if (listItem) {
    listItem.remove();
    }
}
});
