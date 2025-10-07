//Barra de contagem de IV
let ivValues = {attack: 0, defense: 0, health: 0};

document.querySelectorAll('.iv-bar').forEach(bar => {
for (let i = 1; i <= 15; i++) {
    const segment = document.createElement('div');
    segment.classList.add('iv-segment');
    segment.dataset.value = i;

    segment.addEventListener('click', () => {
    const value = parseInt(segment.dataset.value);
    //Atualiza o visual

    bar.querySelectorAll('.iv-segment').forEach((seg, idx) => {
        seg.classList.toggle('active', idx < value);
    });
    
    //Atualiza os valores armazenados
    const stat = bar.dataset.stat;
    ivValues[stat] = value;

    //Seleciona valor
    document.getElementById(bar.dataset.stat + '-value').textContent = value;
    });

    bar.appendChild(segment);
}
});

function calculoDeIv() {    
    let atk = ivValues.attack; 
    let def = ivValues.defense;
    let ps = ivValues.health; 

    document.getElementById("botao-restart").removeAttribute("disabled");
    
    if(isNaN(atk) || isNaN(def) || isNaN(ps)){
        mensagemIv.textContent = "Preencha todos os campos!"
        return;
    };

    let soma = ((atk + def + ps) / 45 * 100);
    document.getElementById('resultado').textContent = `O IV do seu pokémon é de: ${parseInt(soma)}%`

    let mensagemIv = document.getElementById("resultado");
    mensagemIv.textContent = `O IV do seu pokémon é de: ${Math.round(soma)} %.`;
};

function reiniciar() {
    ivValues = {attack: 0, defense: 0, health: 0};
    document.querySelectorAll('.iv-segment').forEach(seg => seg.classList.remove('active'));
    document.querySelectorAll('.value-display').forEach(el => el.textContent = '0');
    document.getElementById('resultado').textContent = "";
    document.querySelector('#botao-restart').setAttribute('disabled', true);
};