export interface tabbledCard {
    bg?: string;
    title?: string;
    class?: string;
    title1?: string;
    title2?: string
}

export const title1: tabbledCard =
{
    title: 'Simple Tab'
}

export const title2: tabbledCard =
{
    title: 'Color Tab'
}

export const tabWithIcon: tabbledCard =
{
    bg: 'nav-primary',
    title: 'Tab With Icon'
}

export const colorOption: tabbledCard =
{
    bg: 'nav-secondary',
    title: 'Color Option'
}

export const materialTabWithIconta: tabbledCard =
{
    class: 'nav-primary',
    title: 'Material tab with icon',
}

export const materialTabWithColorsecondary: tabbledCard =
{
    class: 'nav-secondary',
    title: 'Material tab with color',
}

export const materialTabWithColorsuccess: tabbledCard =
{
    class: 'nav-success',
    title: 'Material tab with color',
}
