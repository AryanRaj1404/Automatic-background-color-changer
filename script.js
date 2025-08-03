 const heading1 = document.querySelector('h1')
    const heading2 = document.querySelector('h2')
    const startButton=document.querySelector('#start')
    const stopButton=document.querySelector('#stop')

    let colors
    function randomColors(){
        let red = Math.ceil((Math.random())*255)
        let green = Math.ceil((Math.random())*255)
        let blue = Math.ceil((Math.random())*255)

        colors = `rgb(${red}, ${green},${blue})`
        return colors
    }
    
    let intervalID
    startButton.addEventListener('click', function(e){
        intervalID=setInterval(function(){
            let randomColor=randomColors()
            document.body.style.backgroundColor=randomColor
            document.querySelector('#color-code').textContent = `Current color = ${colors}`
            console.log(colors)
        },1000)
    })

    stopButton.addEventListener('click', function(e){
        clearInterval(intervalID)
    })
