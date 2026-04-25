const promiseOne = new Promise(function(resovle,reject){
    //Do an asyn task
    // DB calls, cryptyography, network
    setTimeout(function(){
        console.log('Async task is complelete')
        resovle();
    },1000)
})
promiseOne.then(function(){
    console.log("Promise consumed")
})