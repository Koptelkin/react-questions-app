import { API_BASE_URL } from '../../../shared/api/config';
import { sanitizeAnswer } from '../lib/sanitizeAnswer';

// Свой тип ошибки: по нему хук отличает «вопроса нет» от сбоя сети или сервера
export class NotFoundError extends Error {
    constructor(message = 'Вопрос не найден') {
        super(message);
        this.name = 'NotFoundError';
    }
}

const isValidData = (data) => {
    return typeof data === 'object' && 
        data !== null && 
        Number.isInteger(data.id) && 
        typeof data.title === 'string' && 
        data.title.length > 0
}

export const fetchQuestion = async (id, controllerSignal) => {

    const response = await fetch(`${API_BASE_URL}/questions/public-questions/${id}`, {
        signal: controllerSignal
    });
    if (!response.ok) {
        if (response.status === 404) throw new NotFoundError();
        throw new Error(`Ошибка при выполнении запроса: ${response.status}`)
    }
    const body = await response.json();

    if (!isValidData(body)) {
        throw new Error('Получены некорректные данные вопроса')
    } 

    return {
        id: body.id,
        title: body.title,
        shortAnswer: sanitizeAnswer(body.shortAnswer),
        longAnswer: sanitizeAnswer(body.longAnswer),
        description: typeof body.description === 'string' ? body.description : '',
        skills:  Array.isArray(body.questionSkills) ? body.questionSkills
            .filter(skill => typeof skill?.title === 'string')
            .map(skill => ({ 
                id: skill.id, 
                title: skill.title.trim() 
            })) : [], 
        rating: Number.isFinite(body.rate) ? body.rate : '—',
        complexity: Number.isFinite(body.complexity) ? body.complexity : '—',
        keywords: Array.isArray(body.keywords) ? body.keywords : [],
        author: body.createdBy?.username ?? null,
    }
}