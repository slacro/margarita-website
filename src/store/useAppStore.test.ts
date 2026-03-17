import { describe, it, expect } from 'vitest'
import { useAppStore } from './useAppStore'

describe('useAppStore', () => {
    it('should have initial language set to es', () => {
        const { language } = useAppStore.getState()
        expect(language).toBe('es')
    })

    it('should toggle theme from dark to light', () => {
        const { theme, toggleTheme } = useAppStore.getState()
        expect(theme).toBe('dark')

        toggleTheme()
        expect(useAppStore.getState().theme).toBe('light')
    })

    it('should change language', () => {
        const { setLanguage } = useAppStore.getState()

        setLanguage('en')
        expect(useAppStore.getState().language).toBe('en')
    })
})
