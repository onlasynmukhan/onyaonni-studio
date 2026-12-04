# OnyaOnni MakeUP Studio

PWA бьюти-студии (макияж, брови и ресницы, уход за лицом, маникюр, педикюр) — п. Шиели. Клиентская часть и кабинет мастера (CRM), RU / KZ / EN, цены в ₸. Данные, чат и фото хранятся в Supabase, приложение работает офлайн.

## Запуск
1. **Supabase** (проект «Onya Beauty Studio»): SQL Editor → вставьте весь `supabase/schema.sql` → Run (один раз, на пустой базе).
2. Authentication → Sign In / Providers → Email: выключите **Confirm email**.
3. Authentication → Users → Add user: `77056773334@onyaonni.app`, свой пароль, **Auto Confirm User**. Затем в SQL Editor:
   `insert into public.staff select id from auth.users where email='77056773334@onyaonni.app';`
4. **GitHub Pages**: Settings → Pages → Source: **GitHub Actions**. Сайт: `https://<логин>.github.io/<репозиторий>/`.

## Подключение к другой базе
В `index.html` замените `SB_URL` и `SB_KEY` (публичный ключ `anon`). Приложение само сбросит кэш и вход от прежней базы. Не добавляйте в код ключ `service_role` и пароль от базы.

## Обновление
Загрузите файлы в `main` — сайт обновится сам. При заметных изменениях увеличивайте версию кэша `V` в `sw.js`.
