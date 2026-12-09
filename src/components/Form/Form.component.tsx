/**
 * This file contains the stylings of the reusable Form component.
 */
import { Typography } from '@mui/material';

import {
    FooterText,
    FormCard,
    PageRoot,
    Subtitle,
} from '@/components/Form/Form.styles';
import { FormProps } from '@/components/Form/Form.types';

export const FormComponent = ({
    title,
    subtitle,
    children,
    footer,
}: FormProps) => (
    <PageRoot>
        <FormCard>
            <Typography variant="h3" component="h1" color="primary">
                {title}
            </Typography>
            <Subtitle variant="body1">{subtitle}</Subtitle>
            {children}
            {footer && <FooterText variant="body2">{footer}</FooterText>}
        </FormCard>
    </PageRoot>
);
