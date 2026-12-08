import { fireEvent, render, screen, within } from '@testing-library/react'
import Page from '../app/[lang]/page'
import { navItems } from '../config/site'
import { cs } from '../i18n/dictionaries/cs'
import { en } from '../i18n/dictionaries/en'

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/navigation')>()),
  usePathname: () => '/en',
}))

const renderPage = async (lang: string) =>
  render(await Page({ params: Promise.resolve({ lang }) } as PageProps<'/[lang]'>))

describe('Home page', () => {
  test('renders English content', async () => {
    await renderPage('en')
    expect(screen.getByRole('heading', { level: 1, name: en.hero.name })).toBeDefined()
    expect(screen.getByText(en.hero.subtitle)).toBeDefined()
    expect(screen.getByText(en.chat.demo[0].text)).toBeDefined()
  })

  test('renders Czech content', async () => {
    await renderPage('cs')
    expect(screen.getByText(cs.hero.subtitle)).toBeDefined()
    expect(screen.getByRole('link', { name: cs.nav.downloadCv })).toBeDefined()
  })

  test('renders every configured nav item', async () => {
    await renderPage('en')
    for (const item of navItems) {
      expect(screen.getByRole('link', { name: en.nav[item.labelKey] })).toBeDefined()
    }
  })

  test('language switcher links to the other locale', async () => {
    await renderPage('en')
    const switcher = screen.getByRole('navigation', { name: en.nav.languageSwitcher })
    expect(within(switcher).getByRole('link', { name: 'CS' }).getAttribute('href')).toBe('/cs')
  })

  test('suggestion chip adds the question to the chat', async () => {
    await renderPage('en')
    const suggestion = en.chat.suggestions[0]
    fireEvent.click(screen.getByRole('button', { name: suggestion.label }))
    expect(screen.getByText(suggestion.question)).toBeDefined()
  })

  test('submitting the form adds a user message', async () => {
    await renderPage('en')
    const input = screen.getByRole('textbox', { name: en.chat.inputLabel })
    fireEvent.change(input, { target: { value: 'Hello there' } })
    fireEvent.click(screen.getByRole('button', { name: en.chat.send }))
    expect(screen.getByText('Hello there')).toBeDefined()
    expect((input as HTMLInputElement).value).toBe('')
  })
})
