import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import styles from './ArticleParamsForm.module.scss';
import { FormEvent, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { Text } from 'src/ui/text/Text';
import {
	defaultArticleState,
	OptionType,
	fontFamilyOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	fontSizeOptions,
	ArticleStateType,
} from 'src/constants/articleProps';
import { Separator } from 'src/ui/separator';

type ArticleFormProps = {
	applyChange: (options: ArticleStateType) => void;
};

export const ArticleParamsForm = ({ applyChange }: ArticleFormProps) => {
	const [isFormOpen, setIsFormOpen] = useState(false);
	const changeFormOpen = () => setIsFormOpen((current) => !current);
	const [formState, setFormState] =
		useState<ArticleStateType>(defaultArticleState);

	const formRef = useRef<HTMLFormElement>(null); //для сайдбара

	useEffect(() => {
		if (!isFormOpen) {
			return;
		}

		const handleClick = (event: MouseEvent) => {
			if (formRef.current && !formRef.current.contains(event.target as Node)) {
				setIsFormOpen(false);
			}
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setIsFormOpen(false);
			}
		};

		window.addEventListener('mousedown', handleClick);
		window.addEventListener('keydown', handleKeyDown);
		return () => {
			window.removeEventListener('mousedown', handleClick);
			window.removeEventListener('keydown', handleKeyDown);
		};
	}, [isFormOpen]);

	const resetHandler = () => {
		setFormState(defaultArticleState);
		applyChange(defaultArticleState);
	};

	// универсальный обработчик для всех полей, функция в функции
	const changeHandler = (field: keyof ArticleStateType) => {
		//field - изменяемое поле, обязано быть каким-либо ключом из типа ArticleStateType
		return (value: OptionType) => {
			// возвращает новую функцию, value - то, что выбрал пользователь, и сразу будет вызвано изменение в состоянии формы
			setFormState((curr) => ({ ...curr, [field]: value })); //копируем текущий объект состояния, но меняем значение того поля, которое выбрал пользователь
		};
	};

	const submitHandler = (e: FormEvent) => {
		e.preventDefault();
		applyChange(formState); //функция от родителя (пропс), передаем туда текущее состояние формы (поднимаем до родителя)
	};
	return (
		<>
			<ArrowButton isOpen={isFormOpen} onClick={changeFormOpen} />
			<aside
				className={clsx(styles.container, {
					[styles.container_open]: isFormOpen,
				})}
				ref={formRef}>
				<form
					className={styles.form}
					onSubmit={submitHandler}
					onReset={resetHandler}>
					<Text as='h1' size={31} weight={800} uppercase>
						Задайте параметры
					</Text>
					<Select
						selected={formState.fontFamilyOption}
						options={fontFamilyOptions}
						onChange={changeHandler('fontFamilyOption')}
						title='шрифт'></Select>
					<RadioGroup
						name='radioFontSize'
						selected={formState.fontSizeOption}
						options={fontSizeOptions}
						onChange={changeHandler('fontSizeOption')}
						title='размер шрифта'></RadioGroup>
					<Select
						selected={formState.fontColor}
						options={fontColors}
						onChange={changeHandler('fontColor')}
						title='цвет шрифта'></Select>
					<Separator></Separator>
					<Select
						selected={formState.backgroundColor}
						options={backgroundColors}
						onChange={changeHandler('backgroundColor')}
						title='цвет фона'></Select>
					<Select
						selected={formState.contentWidth}
						options={contentWidthArr}
						onChange={changeHandler('contentWidth')}
						title='ширина контента'></Select>
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
