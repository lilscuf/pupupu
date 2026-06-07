# Ревью кода и оценка качества (IEEE 1028-2008)

## 1. Критерии оценки (RUP Checklist)

### Архитектура
- [ ] Разделение на компоненты (pages, components, ui)
- [ ] Отсутствие дублирования кода (DRY)
- [ ] Единый источник истины (single source of truth)

### React специфика
- [ ] Функциональные компоненты + хуки
- [ ] Оптимизация (React.memo, useCallback, useMemo)
- [ ] Отсутствие утечек памяти (cleanup в useEffect)

### Производительность (Lighthouse)
- [ ] Performance ≥ 90
- [ ] Accessibility ≥ 90
- [ ] SEO ≥ 90
- [ ] Best Practices ≥ 90

### Адаптивность
- [ ] Mobile-first подход
- [ ] Гибкие сетки (Grid / Flexbox)
- [ ] Медиа-запросы для 320px, 768px, 1280px

### Доступность (WCAG 2.1)
- [ ] Семантические теги (header, main, nav, section)
- [ ] Alt для изображений
- [ ] ARIA-метки для интерактивных элементов

## 2. Инструменты проверки
- ESLint (Airbnb config)
- Prettier
- Lighthouse CI
- React DevTools

## 3. Процесс ревью (GitFlow)
1. Создание feature-ветки от dev
2. Pull Request с описанием изменений
3. Автоматические проверки (GitHub Actions)
4. Ручное ревью (минимум 1 аппрув)
5. Слияние в dev