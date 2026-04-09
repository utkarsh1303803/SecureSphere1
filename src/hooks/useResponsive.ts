import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';
import { BREAKPOINTS, getTypography, GRID } from '../constants/theme';

export type DeviceType = 'XS' | 'mobile' | 'tablet' | 'desktop';

export const useResponsive = () => {
    const { width, height } = useWindowDimensions();

    return useMemo(() => {
        const isVeryNarrow = width <= 320;
        const isXS = width < BREAKPOINTS.SM;
        const isMobile = width < BREAKPOINTS.LG;
        const isTablet = width >= BREAKPOINTS.LG && width < BREAKPOINTS.XXL;
        const isDesktop = width >= BREAKPOINTS.XXL;
        const isLandscape = width > height;

        const typography = getTypography(width);

        const grid = isDesktop
            ? GRID.DESKTOP
            : (isTablet ? GRID.TABLET : GRID.MOBILE);

        const deviceType: DeviceType = isDesktop
            ? 'desktop'
            : isTablet
                ? 'tablet'
                : isVeryNarrow
                    ? 'XS'
                    : 'mobile';

        return {
            width,
            isXS,
            isMobile,
            isTablet,
            isDesktop,
            isVeryNarrow,
            isLandscape,
            deviceType,
            window: { width, height },
            typography,
            grid: { ...grid, window: { width, height } }, // Inject window for easy access in width calcs
            // Helper for layout decisions
            allowTwoColumns: isTablet || isDesktop,
            fullWidthButtons: isMobile,
            stackVertical: isMobile,
        };
    }, [width, height]);
};
