/**
 * This file contains the Header component.
 */

import { useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Badge, Button, IconButton, Menu, MenuItem } from '@mui/material';

import {
    ButtonStyles,
    CompanyName,
    HeaderStyle,
    Logo,
    ProfileButton,
} from '@/components/Header/Header.styles';
import { logout } from '@/state/slices/authSlice';
import { CartCount } from '@/state/slices/cartSlice';
import { RootState } from '@/state/store';

export const Header = () => {
    const { user } = useSelector((state: RootState) => state.auth);
    const isAuthenticated = user !== null;
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const handleLogout = () => {
        setAnchorEl(null);
        dispatch(logout());
        void navigate('/login');
    };
    const role = user?.role;
    const cartCount = useSelector(CartCount);
    return (
        <HeaderStyle>
            <Logo to="/">
                <img
                    src="/logo.svg"
                    alt="Company-Logo"
                    height="70"
                    width="70"
                />
                <CompanyName>BiteBox</CompanyName>
            </Logo>
            <ButtonStyles>
                {isAuthenticated ? (
                    <>
                        {role === 'Customer' && (
                            <IconButton
                                component={Link}
                                to="/cart"
                                color="inherit"
                                aria-label={`Cart, ${cartCount} items`}
                            >
                                <Badge
                                    badgeContent={cartCount}
                                    color="secondary"
                                >
                                    <ShoppingCartIcon />
                                </Badge>
                            </IconButton>
                        )}
                        <ProfileButton
                            aria-label="Profile"
                            onClick={(e) => {
                                setAnchorEl(e.currentTarget);
                            }}
                        >
                            <AccountCircleIcon />
                        </ProfileButton>
                        <Menu
                            anchorEl={anchorEl}
                            open={Boolean(anchorEl)}
                            onClose={() => setAnchorEl(null)}
                        >
                            <MenuItem
                                disableRipple
                                sx={{
                                    cursor: 'default',
                                    pointerEvents: 'none',
                                    '&:hover': {
                                        backgroundColor: 'transparent',
                                    },
                                }}
                            >
                                Hello {user?.name}!
                            </MenuItem>
                            <MenuItem
                                component={Link}
                                to="/orders"
                                onClick={() => setAnchorEl(null)}
                            >
                                {role === 'Owner'
                                    ? 'Incoming orders'
                                    : 'My orders'}
                            </MenuItem>
                            <MenuItem onClick={handleLogout}>Logout</MenuItem>
                        </Menu>
                    </>
                ) : (
                    <>
                        <Button
                            variant="contained"
                            color="secondary"
                            size="large"
                            component={Link}
                            to="/login"
                        >
                            Log In
                        </Button>
                        <Button
                            variant="contained"
                            color="secondary"
                            size="large"
                            component={Link}
                            to="/register"
                        >
                            Sign Up
                        </Button>
                    </>
                )}
            </ButtonStyles>
        </HeaderStyle>
    );
};
