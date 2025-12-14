// Callbacks , Promises , And async/await -> baad mein

//Callbacks

/* 
function connectingToServer(cbfn){
    console.log("Connecting to server...");
    setTimeout ( () =>{
        console.log("connected to server...");
        cbfn();
    }, 2000)
}

function fetchCourses(cbfn){
    console.log("fetching courses...");
    setTimeout ( () => {
        cbfn(["course 1","course 2","course 3"]);
    }, 1200)
}

connectingToServer(function(){
    fetchCourses(function(data){
        console.log(data);
        
    })
});

*/

// Promises
function connectToServer(){
    console.log("connecting to server...");
    
    return new Promise(function(resolve,reject){
        setTimeout ( function() {
            resolve("connected");
        },2000)
    })
}

function getCourses(){
    console.log("getting courses..");

    return new Promise(function(resolve,reject){
        setTimeout(function(){
            resolve(["course 1", "course 2", "course 3"]);
        },1200)
    })
}

connectToServer()
.then(function(response){
    console.log(response);

    return getCourses()
})
.then(function(response){
    console.log(response);
})