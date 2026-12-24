import { expect, test } from 'claude-code/testing'

const FOOTER = {
  plugin: 'limite-5h',
  component: 'SessionMode',
  surface: 'desktop',
  props: { modes: ['focus'] },
} as const

const measure = (percentUsed: number) => ({
  context: { window: 200000 },
  rateLimits: [
    { kind: 'seven_day', percentUsed: 12 },
    { kind: 'five_hour', percentUsed },
  ],
  changed: ['rateLimits' as const],
})

test('muestra el límite de 5 horas y lo actualiza', async ($, on) => {
  on('session.measure', (_, e) => ({ changed: e.changed }))
  const ui = await $.ui.mount(FOOTER)
  expect((await ui.find({ type: 'Text', text: /%/ }))?.text).toBe('–%')

  await $.session.measure(measure(63.4))
  expect((await ui.find({ type: 'Text', text: /%/ }))?.text).toBe('63%')

  await $.session.measure(measure(71))
  expect((await ui.find({ type: 'Text', text: /%/ }))?.text).toBe('71%')
  await ui.unmount()
})

test('al abrir una sesión toma la última lectura del motor', async ($, on) => {
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.usage', () => ({
    value: {
      startedAt: 0,
      context: { window: 200000 },
      rateLimits: [{ kind: 'five_hour', percentUsed: 40 }],
    },
  }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const ui = await $.ui.mount(FOOTER)
  expect((await ui.find({ type: 'Text', text: /%/ }))?.text).toBe('40%')
  await ui.unmount()
})

for (const [theme, ink, paper] of [
  [undefined, '#ffffff', '#1f1f1f'],
  ['dark', '#ffffff', '#1f1f1f'],
  ['light', '#000000', '#e0e0e0'],
] as const) {
  test(`colores con theme ${theme ?? 'sin configurar'}`, { options: theme ? { theme } : {} }, async $ => {
    const ui = await $.ui.mount(FOOTER)
    const number = await ui.find({ type: 'Text', text: /%/ })
    expect(number?.props.color).toBe(ink)
    const boxes = await ui.findAll({ type: 'Box' })
    const square = boxes.find(box => box.props.backgroundColor !== undefined)
    expect(square?.props.backgroundColor).toBe(paper)
    expect(square?.props.borderColor).toBe(ink)
    await ui.unmount()
  })
}
