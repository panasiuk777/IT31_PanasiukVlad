This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.




## Таблиця спостережень

| Режим | Чи дозволений кеш? | Коли очікується нове отримання даних? |
|---|---|---|
| no-store | Ні | Під час кожного серверного запиту |
| force-cache | Так | Коли придатного запису в кеші немає або його потрібно оновити |
| revalidate: 60 | Так | Після закінчення 60 секунд, під час наступного запиту запускається оновлення кешу |

## Висновок

Під час практичної роботи я навчився отримувати дані із зовнішнього API за допомогою fetch(). Ознайомився з режимами кешування no-store, force-cache та revalidate. Додав обробку станів завантаження та помилок за допомогою loading.tsx і error.tsx. У результаті створив сторінку зі списком 10 завдань та їхніми статусами.



 Контрольні запитання

1 Для отримання даних із зовнішніх джерел або API.

2.Щоб виконувати асинхронні операції та дочекатися отримання даних.

3 Щоб перевірити, чи успішно виконався HTTP-запит.

4.force-cache використовує кешовані дані, а no-store отримує нові дані без використання кешу.
5.Це означає, що кеш потрібно повторно перевіряти після 60 секунд під час наступного запиту.

6.loading.tsx показує повідомлення під час завантаження, а error.tsx відображає помилку та дозволяє повторити спробу.
