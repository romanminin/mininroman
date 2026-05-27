import './Contact.scss'
import Section from '@/layouts/Section'
import Field from '@/components/Field'
import Checkbox from '@/components/Checkbox'
import Button from '@/components/Button'
import { personal, socialLinks } from '@/constants/portfolio'

export default () => {
  return (
    <Section
      className="contact"
      title="Контакты"
      titleId="contact-title"
      description="Напишите — отвечу в течение дня"
      id="contact"
      extraAttrs={{ 'data-js-scrollspy-section': '' }}
    >
      <div className="contact__grid">
        <form
          className="contact__form"
          action="#"
          method="post"
          data-js-reveal=""
          data-js-reveal-type="left"
        >
          <Field label="Имя" placeholder="Как к вам обращаться" isRequired />
          <Field
            label="Email"
            type="email"
            placeholder="you@example.com"
            isRequired
          />
          <Field
            label="Телефон"
            placeholder="+7 (999) 999-99-99"
            inputMode="tel"
            mask="+7 (000) 000-00-00"
          />
          <Field
            label="Сообщение"
            type="textarea"
            placeholder="Расскажите о проекте..."
            isRequired
          />
          <Checkbox
            id="contact-consent"
            name="personal-data-consent"
            isRequired
            className="contact__consent"
          >
            Я даю{' '}
            <a href="/personal-data">
              согласие на обработку персональных данных
            </a>{' '}
            и ознакомлен(а) с{' '}
            <a href="/privacy">политикой конфиденциальности</a>.
          </Checkbox>
          <Button className="button--primary contact__submit" type="submit">
            Отправить
          </Button>
        </form>
        <aside
          className="contact__aside"
          data-js-reveal=""
          data-js-reveal-type="right"
          data-js-reveal-delay="2"
        >
          <p className="contact__intro">
            Открыт к фрилансу, удалёнке и долгосрочным проектам. Предпочитаю
            почту — так проще приложить ссылки и ТЗ.
          </p>
          <a className="contact__email" href={`mailto:${personal.email}`}>
            {personal.email}
          </a>
          <nav className="contact__social" aria-label="Социальные сети">
            <ul className="contact__social-list" data-js-reveal-group="">
              {socialLinks.map(({ label, href }, index) => (
                <li className="contact__social-item" key={index} data-js-reveal="">
                  <a
                    className="contact__social-link"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </Section>
  )
}
