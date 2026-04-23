const form = document.querySelector('form');
// this usecase will give empty
// const height = parseInt(document.querySelector('#height').value);

form.addEventListener('submit',function(e){
    e.preventDefault();
    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const result = document.querySelector('#result');

    if (height === '' || height< 0 || isNaN(height) && weight === '' || height<0 || isNaN(weight)) {
        result.innerHTML = 'please give a valid value'        
    }
    else if (height === '' || height< 0 || isNaN(height)) {
        result.innerHTML = 'please give a valid height'
    }
    else if (weight === '' || height<0 || isNaN(weight)) {
        result.innerHTML = 'please give a valid weight'
    }
    else
    {
        const bmi =(weight/((height*height)/10000)).toFixed(2)
        //show the result
        result.innerHTML = `<span>${bmi}</span>`
    }
})