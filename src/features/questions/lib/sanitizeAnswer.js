import DOMPurify from 'dompurify';

//так как рендерю сырую разметку с сервера на всякий случай чищу от скриптов
export const sanitizeAnswer = (html) => {
    return DOMPurify.sanitize(html, {
        FORBID_TAGS: ['style'],
        FORBID_ATTR: ['style'],
    })
}