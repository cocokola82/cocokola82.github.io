// "Every great game begins with a single scene. Let's make this one unforgettable!"
export class MainMenu extends Phaser.Scene {
    constructor() {
        super('MainMenu');
    }

    init() {
        // Initialize scene
    }

    preload() {
        // Load assets
        this.load.image('bg1', 'assets/bg1.png');
        this.load.image('BFBLogo', 'assets/BFBLogog.png')
        this.load.image('RunLogo', 'assets/RunLogo.png');
        this.load.image('playButton', 'assets/playButton.png');
        this.load.image('HTPHover', 'assets/HTPHover.png');
        this.load.image('HTPUnclicked', 'assets/HTP Unclicked.png');
        this.load.image('CUH', 'assets/CUH.png');
        this.load.image('CH', 'assets/CH.png')
        this.load.audio('MM', 'assets/MM.mp3');
    }

    create() {
        // Create game objects
        let Hover = false;

        this.MM = this.sound.add('MM', {
            loop: true,
            volume: 0.5,
        });
        this.MM.play();

        this.add.image(460, 270, 'bg1');

        const BFB = this.add.image(220, 120, 'BFBLogo');
        BFB.setScale(0.25);

        const RUN = this.add.image(197, 220, 'RunLogo');
        RUN.setScale(0.37);

        const playButton = this.add.image(190, 390, 'playButton').setInteractive();
        playButton.setScale(0.20);
        playButton.setRotation(33);

        const HTP = this.add.sprite(650, 140, 'HTPUnclicked').setInteractive();
        HTP.setScale(0.75);

        const creditsButton = this.add.image(650,240, 'CUH').setInteractive();
        creditsButton.setScale(0.73);

        const best = localStorage.getItem('highScore') || '0';
        this.add.text(745, 490, 'Best: ' + best, { fontSize: '32px', fill: '#000000' });
       
       //this just mkaes the logo flot up an down
    this.tweens.add({
            targets: BFB,
            y: 110,
            duration: 1500,
            ease: 'Sine.inOut',
            yoyo: true,
            loop: -1
        })
        this.tweens.add({
            targets: RUN,
            y: 210,
            duration: 1500,
            ease: 'Sine.inOut',
            yoyo: true,
            loop: -1
        })
        
    //if hover is false and the mouse is over the image, change the image
        HTP.on('pointerover', () =>{
            if (!Hover){
                HTP.setTexture('HTPHover');
                Hover = true;
            }
        })

    //sets the over back to false after it leaves the cursor
        HTP.on('pointerout', () =>{
            if (Hover){
                HTP.setTexture('HTPUnclicked');
                Hover = false;
            }
        })
    
        creditsButton.on('pointerover', () =>{
            if (!Hover){
                creditsButton.setTexture('CH');
                Hover = true;
            }
        })

        creditsButton.on('pointerout', () =>{
            if (Hover){
                creditsButton.setTexture('CUH');
                Hover = false;
            }
        })

    //play button gets bigger, indicating it is hvered over and being selected
         playButton.on('pointerover', () =>{
            if (!Hover){
                playButton.setScale(0.23);
                Hover = true;
            }
        })

    //sets the over back to false after it leaves the cursor, didicating it is not selcted
        playButton.on('pointerout', () =>{
            if (Hover){
                playButton.setScale(0.20);
                Hover = false;
            }
        })

    //when the button is clicked, it starts the game
    playButton.on('pointerdown', () =>{
        this.scene.start('MainGame');
        this.MM.stop();
    })     
     HTP.on('pointerdown', () =>{
        this.scene.start('HTP');
        this.MM.pause();
    }) 
    creditsButton.on('pointerdown', () =>{
        this.scene.start('Credits');
        this.MM.pause();
    }) 

    }
}
