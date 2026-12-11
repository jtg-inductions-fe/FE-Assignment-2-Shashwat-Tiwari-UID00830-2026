import { Box, TextField, ToggleButton } from '@mui/material';
import { styled } from '@mui/material/styles';

export const PageRoot = styled('section')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(5),
    padding: theme.spacing(4, 2),
    [theme.breakpoints.up('md')]: {
        padding: theme.spacing(5, 8),
    },
}));

export const Searchbar = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(4),
    [theme.breakpoints.up('md')]: {
        flexDirection: 'row',
        alignItems: 'center',
    },
}));

export const SearchField = styled(TextField)({
    flex: 1,
});

export const CardGrid = styled(Box)(({ theme }) => ({
    display: 'grid',
    gap: theme.spacing(7),
    gridTemplateColumns: '1fr',
    [theme.breakpoints.up('sm')]: {
        gridTemplateColumns: 'repeat(2,1fr)',
    },
    [theme.breakpoints.up('md')]: {
        gridTemplateColumns: 'repeat(3,1fr)',
    },
    [theme.breakpoints.up('lg')]: {
        gridTemplateColumns: 'repeat(4,1fr)',
    },
    [theme.breakpoints.up('xl')]: {
        gridTemplateColumns: 'repeat(5,1fr)',
    },
}));

export const PageHeader = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(3),
}));

export const ButtonContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    gap: theme.spacing(4),
    flexWrap: 'wrap',
}));

export const StyledToggleButton = styled(ToggleButton)(({ theme }) => ({
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.background.paper,
    border: theme.borders.Border,
    borderRadius: theme.shape.borderRadius,
    '&.Mui-selected': {
        color: theme.palette.primary.contrastText,
        backgroundColor: theme.palette.primary.main,
    },
    '&.Mui-selected:hover': {
        backgroundColor: theme.palette.primary.dark,
    },
}));
