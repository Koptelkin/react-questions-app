import { useEffect, useEffectEvent, useState } from "react";
import { SearchIcon } from "../../../../shared/ui/SearchIcon/SearchIcon";
import { useDebounce } from "../../../../shared/hooks/useDebounce";
import styles from "./SearchInput.module.css";

export function SearchInput({ onSearchChange, value }) {

    // Текст в поле: меняется на каждую букву
    const [inputValue, setInputValue] = useState(value);
    // value с прошлого рендера: по нему видно, что value изменился
    const [prevValue, setPrevValue] = useState(value);

    const debouncedValue = useDebounce(inputValue);
    const debouncedSearch = debouncedValue.trim();

    // value изменился снаружи (кнопка «Назад», переход по ссылке) →
    // показать в поле новое значение. Делается прямо при рендере, без эффекта.
    // Если value совпал с тем, что поле само отправило, это «эхо» нашего ввода:
    // поле не трогаем, иначе затрём то, что пользователь допечатал за это время
    if (value !== prevValue) {
        setPrevValue(value);
        if (value !== debouncedSearch) setInputValue(value);
    }

    // Читает свежие value и onSearchChange, но сам эффект от них не зависит
    const sendSearch = useEffectEvent((search) => {
        if (search !== value) onSearchChange(search);
    });

    // Запускается только когда устоялся ввод пользователя.
    // Изменение value снаружи эффект не запускает, поэтому старый текст
    // из поля не «перебивает» навигацию по истории
    useEffect(() => {
        sendSearch(debouncedSearch);
    }, [debouncedSearch]);

    const handleInputChange = (event) => {
        setInputValue(event.target.value);
    }

    return (
        <form className={styles.form} role="search" onSubmit={(event) => event.preventDefault()}>
            <SearchIcon className={styles.icon}/>
            <input
                className={styles.input}
                placeholder="Введите текст для поиска"
                type="search"
                aria-label="Поиск по вопросам"
                onChange={handleInputChange}
                value={inputValue}
            />
        </form>
    )
}
