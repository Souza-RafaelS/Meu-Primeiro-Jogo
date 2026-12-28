export class MenuState {

    constructor(game) {

        this.game = game;

        this.options = ["Jogar", "Continuar", "Opções", "Creditos" ];

        this.selectIndex = 0;

        //this.blinkTimer = 0;
        this.blinkAlpha = 1;
        this.blinkDirection = -1;
    }


    enter() {
        this.selectedIndex = 0;
        this.blinkAlfa = 1;
        this.blinkDirection = -1;
        
        //console.log("ENTROU NO MENU");
    }


    exit() {

        //console.log("SAIU DO MENU");
    }


    update(delta) {

        //console.log(delta);

        //if (this.game.input.isActionPressed("playerAttack1")) {

            //this.game.startGame();
        //}

        if(this.game.input.isActionPressed("moveUp")) {
            this.selectedIndex--;
            if (this.selectedIndex < 0){
                this.selectedIndex = this.options.length - 1;
            }
        }

        if(this.game.innput.isActionPressed("moveDown")) {
            thid.selectedIndex++;
            if (this.selectedIndex >= this.option.length) {
                this.selectedIndex = 0;
            }
        }

        if (this.game.input.isActionPressed("playerAttack1")) {
            this.selectOption();
        }

        const blinkSpeed = 1.8;
        this.blinkAlpha +=
            this.blinkDirection * blinkSpeed * delta;


        if (this.blinkAlpha <= 0.3) {
            this.blinkAlpha = 0.3;
            this.blinkDirection = 1;
        } else if (this.blinkAlpha >= 1) {
            this.blinkAlpha = 1
            this.blinkDirection = -1;
        }
    }

    selectedOption() {
        const chosen = this.option[this.selectedIndex];

        switch (chosen) {
            case "Jogar":
                this.game.startGame();
                break;
            case "Continuar":
                console.log ("Carregar Jogo Salvo...");
                break;
            case "Opições":
                console.log ("Abrir medu de Opções...");
                break;
            case "Créditos":
                console.log ("Abrir tela de créditos...");
                break;
        }
    }


    render(renderer) {

        renderer.fillScreen("#202040");

        renderer.drawText(
            "MEU PRIMEIRO GAME",
            renderer.width / 2,
            140,
            "#d6b15a",
            "bold 32px Courier New",
            "center"
            );

        const startY = 230;
        const lineHeight = 40;

        for (let i = 0; i < this.options.length; i++) {
            const isSelected = i === this.selctedIndex;
            const y = startY + i * lineHeight;

            const textColor = isSelected ? "#f5d76e" : "#ffffff";

            renderer.drawText(
                this.options[i],
                renderer.width / 2,
                y,
                textColor,
                "22px Arial",
                "center"
           );

            if (isSelected) {
               renderer.drawText(
                   ">",
                   renderer.width / 2 - 95,
                   y,
                   "#f5d76e",
                   "18px Arial",
                   "center",
                   this.blinkAlpha
                );
            }
        }

        renderer.drawText(
            "SETAS: MOVER.  |. SPACE: CONFIRMAR",
            renderer.width /2,
            renderer.height - 40,
            "#aaaaaa",
            "14px Arial",
            "center"
            );
    }

}
