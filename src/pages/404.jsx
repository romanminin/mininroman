import Button from '@/components/Button'

export const metadata = {
  title: 'Страница не найдена',
}

export default () => {
  return (
    <section className="not-found container">
      <p className="not-found__code" aria-hidden="true">
        404
      </p>
      <h1 className="not-found__title">Страница не найдена</h1>
      <p className="not-found__text">
        Похоже, такой страницы нет. Вернитесь на главную.
      </p>
      <Button className="button--primary" href="/">
        На главную
      </Button>
    </section>
  )
}
