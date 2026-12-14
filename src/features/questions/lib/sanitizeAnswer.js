import DOMPurify from 'dompurify';

export const sanitizeAnswer = (html) => {
    return DOMPurify.sanitize(html, {
        FORBID_TAGS: ['style'],
        FORBID_ATTR: ['style'],
    })
}