function displayCar(){
    console.log("Car");
}
function displayBike(){
    console.log("Bike");
}  
function displayTruck(){
    console.log("Truck");
}   

function vehicleInfo(vehicleCategory,callbackFn){
    callbackFn();
}

vehicleInfo("Car",displayCar);
vehicleInfo("Bike",displayBike);
vehicleInfo("Truck",displayTruck);