# Автономный Baddyy

Из корня репозитория запустите команды с установленными Playwright и Chromium.

```sh
node checks/build-offline-catalogue.mjs
python3 offline/build.py
```

Сборка захватывает каталог из текущего состояния репозитория и создаёт `offline/Baddyy-Constructor.html`. Откройте этот файл в браузере. Собранный HTML и промежуточный каталог не коммитятся.

Для офлайн-проверки HTML-экспорта каждого шаблона запустите `node checks/export-corpus.mjs`. Переменная `BADDYY_CORPUS_REPORT` задаёт путь к JSON-результатам, а `BADDYY_WEBKIT=1` переключает прогон на WebKit.
