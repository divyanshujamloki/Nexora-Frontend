import { ButtonHTMLAttributes, forwardRef } from 'react';
import { type VariantProps, cva } from 'class-variance-authority';
import styles from './Button.module.css';

const buttonVariants = cva(styles.base, {
    variants: {
        variant: {
            default: styles.default,
            destructive: styles.destructive,
            outline: styles.outline,
            secondary: styles.secondary,
            ghost: styles.ghost,
            link: styles.link,
        },
        size: {
            default: styles.sizeDefault,
            sm: styles.sizeSm,
            lg: styles.sizeLg,
            icon: styles.sizeIcon,
        },
    },
    defaultVariants: {
        variant: 'default',
        size: 'default',
    },
});

export interface ButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        return (
            <button
                className={`${buttonVariants({ variant, size })} ${className || ''}`}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
