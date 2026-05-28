import { MainMenu,} from './scenes/MainMenu.js';
import { MainGame } from './scenes/MainGame.js';
import { HTP } from './scenes/HTP.js';
import { Credits } from './scenes/Credits.js';

const config = {
    type: Phaser.AUTO,
    width: 920,
    height: 540,
    physics: {
        default: 'arcade',      
        arcade: {
            debug: true,
            gravity: { y: 650 },
        }
    },
    backgroundColor: '#111111',
    pixelArt: true,
    scene: [
        MainMenu, MainGame, HTP, Credits
    ],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
}

new Phaser.Game(config);
            