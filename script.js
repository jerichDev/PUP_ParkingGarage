const carPlate = ['CAR01','CAR02'];



renderCarPlate();

function renderCarPlate() {

    let carPlateHTML = '';

    for (let i = 0; i < carPlate.length; i++) {
        const car = carPlate[i];
        const html = `
        <p>
            ${car}
            <button onclick="
                carPlate.splice(${i}, 1);
                renderCarPlate();
            " style="background-color: red; color: white; border: none;
            ">departure</button>
                
        </p>`;
        carPlateHTML += html;
    };
    

    document.querySelector('.car-show')
    .innerHTML = carPlateHTML;
};



function arriveCar() {
    const inputElement = document.querySelector('.car-input');
    const name = inputElement.value;
    
    if (carPlate.length > 9) {
        alert('Maximum Parking reached! (10)')
    } else {
        carPlate.push(name);
    }
   
    

    inputElement.value = '';

    renderCarPlate();
}