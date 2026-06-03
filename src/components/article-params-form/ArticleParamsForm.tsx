import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import styles from './ArticleParamsForm.module.scss';
import { FormEvent, useState } from 'react';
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
	applyChange: (options: ArticleStateType) => void; // функция, принимает объект со всеми параметрами формы
};

export const ArticleParamsForm = ({ applyChange }: ArticleFormProps) => {
	const [isOpen, setIsOpen] = useState(false); // создали общее состояние для кнопки и видимости формы
	const changeOpen = () => setIsOpen((current) => !current); // создали обработчик, меняет состояние на противоположное
	const [formState, setFormState] =
		useState<ArticleStateType>(defaultArticleState); //состояние для всех полей формы

	const resetHandler = () => {
		//создали обработчик сброса до значений по умолчанию
		setFormState(defaultArticleState);
		applyChange(defaultArticleState); //вернули страницу в первоначальный вид
	};
	// универсальный обработчик для всех полей, функция в функции
	const changeHandler = (field: keyof ArticleStateType) => {
		//field - изменяемое поле, обязано быть каким-либо ключом из типа ArticleStateType
		return (value: OptionType) => {
			// возвращает новую функцию, value - то, что выбрал пользователь, и сразу будет вызвано изменение в состоянии формы
			setFormState((curr) => ({ ...curr, [field]: value })); //копируем текущий объект состояния, но меняем значение того поля, которое выбрал пользователь
		};
	};
	//обработчик отправки формы
	const submitHandler = (e: FormEvent) => {
		e.preventDefault(); //отменяем перезагрузку
		applyChange(formState); //функция от родителя (пропс), передаем туда текущее состояние формы (поднимаем до родителя)
	};
	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={changeOpen} />
			<aside
				className={clsx(styles.container, { [styles.container_open]: isOpen })}>
				{' '}
				{/* styles.container - всегда, styles.container_open - будет добавляться в зависимости от состояния*/}
				<form className={styles.form} onSubmit={submitHandler}>
					{' '}
					{/* предотвращаем отправку формы */}
					<Text as='h1' size={31} weight={800} uppercase dynamicLite>
						Задайте параметры
					</Text>{' '}
					{/* по примеру Article */}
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
						<Button
							title='Сбросить'
							htmlType='reset'
							type='clear'
							onClick={resetHandler}
						/>
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
