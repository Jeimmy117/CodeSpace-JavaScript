function calculateVolume() {
    

    // Get the radius from the input field
    let radius = document.getElementById("radius").value;

    // Ensure the radius is a positive number
    if (radius < 0) 
        alert ("Please enter a positive number for the radius.");
    
	
    // Calculate the volume using the formula V = (4/3) * π * r³
    let volume = (4 / 3) * Math.PI * Math.pow(radius, 3);

    // Format the volume to four decimal places
    volume = volume.toFixed(4);

    // Display the volume in the output field
    document.getElementById("volume").value = volume;

    // Prevent form submission
    return false;
}

