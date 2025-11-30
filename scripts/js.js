$(() => {

    $(".start").on({
        click: () => {
            $(".intro-wrapper").fadeOut(300)
            $(".hit").fadeIn(150)
            $(".stand").fadeIn(150)
            blackjack()
        }
    })

    const blackjack = () => {

        let playing = true
        let coins = 1000
        let playerHand = []
        let dealerHand = []
        let playerHandTotal = 0
        let dealerHandTotal = 0


        function Cards (name, value, img) {
            this.name = name;
            this.value = value;
            this.img = img;
        }

        let deck = [
            new Cards ("AoS", 11 , "img/AoS.png"),
            new Cards ("2oS", 2 , "img/2oS.png"),
            new Cards ("3oS", 3 , "img/3oS.png"),
            new Cards ("4oS", 4 , "img/4oS.png"),
            new Cards ("5oS", 5 , "img/5oS.png"),
            new Cards ("6oS", 6 , "img/6oS.png"),
            new Cards ("7oS", 7 , "img/7oS.png"),
            new Cards ("8oS", 8 , "img/8oS.png"),
            new Cards ("9oS", 9 , "img/9oS.png"),
            new Cards ("10oS", 10 , "img/10oS.png"),
            new Cards ("JoS", 10 , "img/JoS.png"),
            new Cards ("QoS", 10 , "img/QoS.png"),
            new Cards ("KoS", 10 , "img/KoS.png"),
            new Cards ("AoC", 11 , "img/AoC.png"),
            new Cards ("2oC", 2 , "img/2oC.png"),
            new Cards ("3oC", 3 , "img/3oC.png"),
            new Cards ("4oC", 4 , "img/4oC.png"),
            new Cards ("5oC", 5 , "img/5oC.png"),
            new Cards ("6oC", 6 , "img/6oC.png"),
            new Cards ("7oC", 7 , "img/7oC.png"),
            new Cards ("8oC", 8 , "img/8oC.png"),
            new Cards ("9oC", 9 , "img/9oC.png"),
            new Cards ("10oC", 10 , "img/10oC.png"),
            new Cards ("JoC", 10 , "img/JoC.png"),
            new Cards ("QoC", 10 , "img/QoC.png"),
            new Cards ("KoC", 10 , "img/KoC.png"),
            new Cards ("AoH", 11 , "img/AoH.png"),
            new Cards ("2oH", 2 , "img/2oH.png"),
            new Cards ("3oH", 3 , "img/3oH.png"),
            new Cards ("4oH", 4 , "img/4oH.png"),
            new Cards ("5oH", 5 , "img/5oH.png"),
            new Cards ("6oH", 6 , "img/6oH.png"),
            new Cards ("7oH", 7 , "img/7oH.png"),
            new Cards ("8oH", 8 , "img/8oH.png"),
            new Cards ("9oH", 9 , "img/9oH.png"),
            new Cards ("10oH", 10 , "img/10oH.png"),
            new Cards ("JoH", 10 , "img/10oH.png"),
            new Cards ("QoH", 10 , "img/QoH.png"),
            new Cards ("KoH", 10 , "img/KoH.png"),
            new Cards ("AoD", 11 , "img/AoD.png"),
            new Cards ("2oD", 2 , "img/2oD.png"),
            new Cards ("3oD", 3 , "img/3oD.png"),
            new Cards ("4oD", 4 , "img/4oD.png"),
            new Cards ("5oD", 5 , "img/5oD.png"),
            new Cards ("6oD", 6 , "img/6oD.png"),
            new Cards ("7oD", 7 , "img/7oD.png"),
            new Cards ("8oD", 8 , "img/8oD.png"),
            new Cards ("9oD", 9 , "img/9oD.png"),
            new Cards ("10oD", 10 , "img/10oD.png"),
            new Cards ("JoD", 10 , "img/JoD.png"),
            new Cards ("QoD", 10 , "img/QoD.png"),
            new Cards ("KoD", 10 , "img/KoD.png")
        ]

        function playerDrawImg(card) {
            const img = $('<img>')
            .attr('src', card.img)
            .addClass('card')
            .hide();
            $('.player-hand').append(img);
            img.delay(300).slideDown(300)
        }

        function dealerDrawImg(card) {
            const img = $('<img>')
            .attr('src', card.img)
            .addClass('card')
            .hide();
            $('.dealer-hand').append(img);
            img.delay(300).slideDown(300)
        }

        function draw() {
            const INDEX = Math.floor(Math.random() * deck.length)
            const CARD = deck[INDEX];
            deck.splice(INDEX, 1)
            return CARD;
        }

        function hit() {
            const card = draw();
            playerHand.push(card);
            playerHandTotal = sumHand(playerHand)
            playerDrawImg(card);
            playerTotal()
        }

        function dealerDraw() {
            const card = draw();
            dealerHand.push(card);
            dealerHandTotal = sumHand(dealerHand)
            dealerDrawImg(card);
            dealerTotal()
        }

        const playerHit = () => {
            $(".hit").on({
                click: () => hit()
            })
        }

        const playerTotal = () => {
            $(".player-total").addClass("value-total").text(playerHandTotal)
        }

        const dealerTotal = () => {
            $(".dealer-total").addClass("value-total").text(dealerHandTotal)
        }

        function sumHand(handSum) {
            let sum = 0
            let aces = 0
            for (let i = 0; i < handSum.length; i++) {
                const card = handSum[i]
                sum += card.value 
                if (card.value === 11) {
                    aces++
                } 
            }
            while (sum > 21 && aces > 0) {
                sum -= 10
                aces--
            }
            return sum
        }

        $(".coins").text(`Coins: ${coins}`)

        // while (playing !== false) {

        // }


        hit()
        hit()

        dealerDraw()
        dealerDraw()

        playerHit()

    
}
    

})
