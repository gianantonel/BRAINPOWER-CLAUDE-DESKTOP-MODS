import { atom, read, update } from 'claude-code'
import type { Register, SessionRateLimit } from 'claude-code'

const percent = atom({ plugin: 'limite-5h', key: 'percent' } as const, null)

// `light` es `dark` con cada color invertido.
const COLORS = {
  dark: { ink: '#ffffff', paper: '#1f1f1f' },
  light: { ink: '#000000', paper: '#e0e0e0' },
} as const

const fiveHour = (limits: readonly SessionRateLimit[]): number | null =>
  limits.find(limit => limit.kind === 'five_hour')?.percentUsed ?? null

export const register: Register = (on, options) => {
  const colors = COLORS[options.theme === 'light' ? 'light' : 'dark']

  on('session.start', async ($, e, next) => {
    const result = await next(e)
    const { rateLimits } = await $.session.usage()
    await update($, percent, () => fiveHour(rateLimits))

    return result
  })

  // El motor avisa tras cada turno y cada vez que el límite se mueve un punto.
  on('session.measure', async ($, e, next) => {
    await update($, percent, () => fiveHour(e.rateLimits))

    return next(e)
  })

  on('ui.render', { component: 'SessionMode' }, async ($, e, next) => {
    if (e.surface !== 'desktop') {
      return next(e)
    }

    const used = await read($, percent)
    const beneath = await next(e)
    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box alignItems="center" gap="sm">
        {beneath}
        <Box
          borderStyle="round"
          borderColor={colors.ink}
          backgroundColor={colors.paper}
          paddingX={0.5}
          flexShrink={0}
        >
          <Text color={colors.ink} weight="bold" tabular wrap="truncate-end">
            {used === null ? '–%' : `${Math.round(used)}%`}
          </Text>
        </Box>
      </Box>
    )
  })
}
