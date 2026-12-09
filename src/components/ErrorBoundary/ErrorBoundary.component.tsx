/**
 *Error boundary that catches render-time errors in its child tree.
 */
import { Component, PropsWithChildren } from 'react';

import { Button } from '@mui/material';

import {
    ErrorAlert,
    ErrorContainer,
} from '@/components/ErrorBoundary/ErrorBoundary.styles';
import { State } from '@/components/ErrorBoundary/ErrorBoundary.types';
/**
 * Catches errors thrown while rendering, or in lifecycle methods of its
 * descendants, and shows a fallback alert instead of a blank screen.
 */
export class ErrorBoundary extends Component<PropsWithChildren, State> {
    state: State = { hasError: false };
    static getDerivedStateFromError(): State {
        return { hasError: true };
    }
    handleReset = () => {
        this.setState({ hasError: false });
    };
    render() {
        if (this.state.hasError) {
            return (
                <ErrorContainer>
                    <ErrorAlert
                        severity="error"
                        action={
                            <Button
                                color="inherit"
                                size="small"
                                onClick={this.handleReset}
                            >
                                Retry
                            </Button>
                        }
                    >
                        Something went wrong
                    </ErrorAlert>
                </ErrorContainer>
            );
        }
        return this.props.children;
    }
}
