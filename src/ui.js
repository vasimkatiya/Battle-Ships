
export const GameBord = () =>{
    const size = 10;
    document.querySelector('.player-board').style.gridTemplateColumns = `repeat(${size},1fr)`;
    document.querySelector('.player-board').style.gridTemplateRows = `repeat(${size},1fr)`;
    document.querySelector('.ai-board').style.gridTemplateColumns = `repeat(${size},1fr)`;
    document.querySelector('.ai-board').style.gridTemplateRows = `repeat(${size},1fr)`;
    for(let i = 0;i<size;i++)
    {
        for(let j = 0;j<size;j++)
        {
            const plaerBox = document.createElement('div');
            document.querySelector('.player-board').appendChild(plaerBox);
            plaerBox.style.border = '1px solid'
            plaerBox.classList.add("player-box");
            const aiBox = document.createElement('div');
            aiBox.style.border = '1px solid'
            document.querySelector(".ai-board").appendChild(aiBox);
            aiBox.classList.add('ai-box');
            document.querySelector(".player-board").insertAdjacentElement('beforeend',plaerBox);
            document.querySelector(".ai-board").insertAdjacentElement('beforeend',aiBox);
        }
    }
}