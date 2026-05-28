// "Every great game begins with a single scene. Let's make this one unforgettable!"
export class HTP extends Phaser.Scene {
    constructor() {
        super('HTP');
    }

    init() {
        // Initialize scene
    }

    preload() {
        // Load assets
        this.load.image('HTP', 'assets/HTP page.png');
        this.load.image('backH', 'assets/BH.png');
        this.load.image('backUH', 'assets/BUH.png');
    }

    create() {
        // Create game objects
    this.add.image(460, 270, 'HTP');
    const backButton = this.add.image(90, 500, 'backUH').setInteractive();;
    backButton.setScale(.5);
      let Hover = false;
        backButton.on('pointerover', () =>{
            if (!Hover){
                backButton.setTexture('backH');
                Hover = true;
            }
        })

        backButton.on('pointerout', () =>{
            if (Hover){
                backButton.setTexture('backUH');
                Hover = false;
            }
        })

    //when the button is clicked, it goes bsck to menu
    backButton.on('pointerdown', () =>{
        this.scene.start('MainMenu');
    })     
    }
}
