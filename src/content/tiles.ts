import type { TileProps } from '../interfaces';

export const TILES: TileProps[] = [
    { size: 'small', text: 'Open Tray', icon: '/components/tiles/disc-tray.png' },
    {
        size: 'small',
        text: 'Change Theme',
        icon: '/components/tiles/theme-selector.png',
        open: 'theme-selector',
    },
    {
        size: 'small',
        image: '/components/tiles/youtube.png',
        redirect: 'https://www.youtube.com/@faell4328',
    },
    { size: 'big', image: '/components/tiles/blog.png', redirect: 'https://blog.rhafaell.com.br' },
    {
        size: 'small',
        text: 'Favorites Games',
        icon: '/components/tiles/mygames.png',
        open: 'games',
    },
    { size: 'small', text: 'About Me', icon: '/components/tiles/about.png', open: 'about-me' },
    {
        size: 'small',
        image: '/components/tiles/github.png',
        redirect: 'https://github.com/Faell4328',
    },
];

export const TRAY_TILE = 0;
