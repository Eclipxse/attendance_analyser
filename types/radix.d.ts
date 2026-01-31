/// <reference types="react" />
/// <reference types="react-dom" />

declare module '@radix-ui/react-slot' {
    import * as React from 'react';
    export const Slot: React.ForwardRefExoticComponent<
        React.HTMLAttributes<HTMLElement> & {
            children?: React.ReactNode;
        } & React.RefAttributes<HTMLElement>
    >;
}
