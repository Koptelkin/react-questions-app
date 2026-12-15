import { COMPLEXITY_OPTIONS, RATING_OPTIONS } from '../constants';

// Допустимые значения берём из тех же констант, по которым рисуются чипы:
const ALLOWED_COMPLEXITY = COMPLEXITY_OPTIONS.map((option) => option.value);
const ALLOWED_RATING = RATING_OPTIONS.map((option) => option.value);

// Целое число больше нуля: подходит и для id, и для номера страницы
const isPositiveInteger = (value) => Number.isInteger(value) && value > 0;

// Убирает повторы: '6,6' не должно дать два одинаковых навыка
const unique = (array) => [...new Set(array)];

// Строка из URL → целое положительное число, иначе fallback.
// '11' → 11; 'abc', '-3', '1.5', '', null → fallback (Number(null) === 0)
const parsePositiveInteger = (value, fallback) => {
    const number = Number(value);
    return isPositiveInteger(number) ? number : fallback;
};

// Строка через запятую → массив непустых частей.
// '6,,22' → ['6', '22']; null и '' → [] (а не [''])
const splitList = (value) => {
    if (!value) return [];
    return value.split(',').filter((part) => part !== '');
};

// Список id: '6,abc,22,6' → [6, 22]
const parseIdList = (value) => {
    return unique(splitList(value).map(Number).filter(isPositiveInteger));
};

// URLSearchParams → { filters, page }.
// Для любого URL возвращает объект той же формы, что INITIAL_FILTERS:
// плохое значение заменяется значением по умолчанию, остальные поля не страдают
export const parseUrlParams = (searchParams) => {
    const filters = {
        search: searchParams.get('search') ?? '',
        specialization: parsePositiveInteger(searchParams.get('specialization'), null),
        skills: parseIdList(searchParams.get('skills')),
        rating: parseIdList(searchParams.get('rating'))
            .filter((value) => ALLOWED_RATING.includes(value)),
        complexity: unique(splitList(searchParams.get('complexity')))
            .filter((value) => ALLOWED_COMPLEXITY.includes(value)),
    };
    const page = parsePositiveInteger(searchParams.get('page'), 1);

    return { filters, page };
};
