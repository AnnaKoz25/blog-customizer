import { CSSProperties, useState } from 'react';
import clsx from 'clsx';

import { Article } from '../article/Article';
import { ArticleParamsForm } from '../article-params-form/ArticleParamsForm';
import {
	ArticleStateType,
	defaultArticleState,
} from './../../constants/articleProps';

import styles from './app.module.scss';

export const App = () => {
	const [statePage, setStatePage] =
		useState<ArticleStateType>(defaultArticleState);

	const pageOptions = (options: ArticleStateType) => {
		//берет настройки, которые пришли из формы
		setStatePage(options); //применяет настройки из формы к странице (через состояние)
	};
	return (
		<main
			className={clsx(styles.main)}
			style={
				//теперь переменные зависят от состояния страницы
				{
					'--font-family': statePage.fontFamilyOption.value,
					'--font-size': statePage.fontSizeOption.value,
					'--font-color': statePage.fontColor.value,
					'--container-width': statePage.contentWidth.value,
					'--bg-color': statePage.backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm applyChange={pageOptions} />{' '}
			{/* связь с дочерним компонентом, оттуда через applyChange(formState) приходят новые настройки */}
			<Article />
		</main>
	);
};
