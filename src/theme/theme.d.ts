import '@mui/material/styles';

declare module '@mui/material/styles' {
    interface Theme {
        borders: {
            Border: string;
            GreenBorder: string;
            GreyBorder: string;
            RedBorder: string;
        };
    }

    interface ThemeOptions {
        borders?: {
            Border?: string;
            GreenBorder?: string;
            GreyBorder?: string;
            RedBorder?: string;
        };
    }
    interface Theme {
        customShape: {
            borderRadius: string | number;
            circularBorderRadius: string;
        };
    }

    interface ThemeOptions {
        customShape?: {
            borderRadius?: string | number;
            circularBorderRadius?: string;
        };
    }
}

export declare module '@mui/material/styles/createMixins' {
    interface Mixins {
        lineClamp: (lines: number) => CSSProperties;
        flexCenter: () => CSSProperties;
    }
}
