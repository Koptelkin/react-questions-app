export const buildUrlParams = (filters, page) => {
    const newUrlParams = new URLSearchParams();

    if (page > 1) newUrlParams.set('page', page);
    if (filters.search) newUrlParams.set('search', filters.search);
    if (filters.specialization !== null) newUrlParams.set('specialization', filters.specialization);
    if (filters.skills.length > 0) newUrlParams.set('skills', filters.skills.join(','));
    if (filters.rating.length > 0) newUrlParams.set('rating', filters.rating.join(','));
    if (filters.complexity.length > 0) newUrlParams.set('complexity', filters.complexity.join(','));

    return newUrlParams;
}