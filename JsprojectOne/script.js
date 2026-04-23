
function createbutton(btnname, btnclass, btid) {
    const button = document.createElement('button');
    
    button.textContent = btnname;      // text set  
    button.className = btnclass;       // class set
    button.id = btid;                 // id set
    
    document.querySelector('div').appendChild(button);
    button.style.backgroundColor = `${btid}`
    
}
const creatbuttons = []
createbutton('red','button','red');
createbutton('green','button','green');
createbutton('blue','button','blue');
createbutton('yellow','button','yellow');
createbutton('orange','button','orange');
createbutton('purple','button','purple');
createbutton('pink','button','pink');
createbutton('brown','button','brown');
createbutton('black','button','black');
createbutton('white','button','white');

createbutton('gray','button','gray');
createbutton('cyan','button','cyan');
createbutton('magenta','button','magenta');
createbutton('lime','button','lime');
createbutton('teal','button','teal');
createbutton('navy','button','navy');
createbutton('maroon','button','maroon');
createbutton('olive','button','olive');
createbutton('gold','button','gold');
createbutton('silver','button','silver');

createbutton('coral','button','coral');
createbutton('aqua','button','aqua');
createbutton('indigo','button','indigo');
createbutton('violet','button','violet');
createbutton('turquoise','button','turquoise');
createbutton('beige','button','beige');
createbutton('chocolate','button','chocolate');
createbutton('crimson','button','crimson');
createbutton('khaki','button','khaki');
createbutton('lavender','button','lavender');

createbutton('plum','button','plum');
createbutton('salmon','button','salmon');
createbutton('tan','button','tan');
createbutton('tomato','button','tomato');
createbutton('wheat','button','wheat');
createbutton('azure','button','azure');
createbutton('bisque','button','bisque');
createbutton('blanchedalmond','button','blanchedalmond');
createbutton('blueviolet','button','blueviolet');
createbutton('burlywood','button','burlywood');

createbutton('cadetblue','button','cadetblue');
createbutton('chartreuse','button','chartreuse');
createbutton('cornflowerblue','button','cornflowerblue');
createbutton('cornsilk','button','cornsilk');
createbutton('darkblue','button','darkblue');
createbutton('darkcyan','button','darkcyan');
createbutton('darkgoldenrod','button','darkgoldenrod');
createbutton('darkgray','button','darkgray');
createbutton('darkgreen','button','darkgreen');
createbutton('darkkhaki','button','darkkhaki');

createbutton('darkmagenta','button','darkmagenta');
createbutton('darkolivegreen','button','darkolivegreen');
createbutton('darkorange','button','darkorange');
createbutton('darkorchid','button','darkorchid');
createbutton('darkred','button','darkred');
createbutton('darksalmon','button','darksalmon');
createbutton('darkseagreen','button','darkseagreen');
createbutton('darkslateblue','button','darkslateblue');
createbutton('darkslategray','button','darkslategray');
createbutton('darkturquoise','button','darkturquoise');

createbutton('darkviolet','button','darkviolet');
createbutton('deeppink','button','deeppink');
createbutton('deepskyblue','button','deepskyblue');
createbutton('dimgray','button','dimgray');
createbutton('dodgerblue','button','dodgerblue');
createbutton('firebrick','button','firebrick');
createbutton('floralwhite','button','floralwhite');
createbutton('forestgreen','button','forestgreen');
createbutton('fuchsia','button','fuchsia');
createbutton('gainsboro','button','gainsboro');

createbutton('ghostwhite','button','ghostwhite');
createbutton('greenyellow','button','greenyellow');
createbutton('honeydew','button','honeydew');
createbutton('hotpink','button','hotpink');
createbutton('indianred','button','indianred');
createbutton('ivory','button','ivory');
createbutton('lawngreen','button','lawngreen');
createbutton('lemonchiffon','button','lemonchiffon');
createbutton('lightblue','button','lightblue');
createbutton('lightcoral','button','lightcoral');

createbutton('lightcyan','button','lightcyan');
createbutton('lightgoldenrodyellow','button','lightgoldenrodyellow');
createbutton('lightgray','button','lightgray');
createbutton('lightgreen','button','lightgreen');
createbutton('lightpink','button','lightpink');
createbutton('lightsalmon','button','lightsalmon');
createbutton('lightseagreen','button','lightseagreen');
createbutton('lightskyblue','button','lightskyblue');
createbutton('lightslategray','button','lightslategray');
createbutton('lightsteelblue','button','lightsteelblue');

const button = document.querySelectorAll('.button')
const body = document.querySelector('body')
 
button.forEach(function (button){
    console.log(button);
    button.addEventListener('click', function(e){
        console.log(e.target);
        body.style.backgroundColor=e.target.id
    })        
});