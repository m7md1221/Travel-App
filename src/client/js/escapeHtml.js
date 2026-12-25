const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

// Makes text from the form or an outside service safe to place in HTML.
export function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => entities[char]);
}
