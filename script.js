const API_KEY = "26837dfa09bf43e2bfd61a254b2e90c7";

const h2=document.getElementById("hd");
function getlocation(){
if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      document.getElementById("lat").textContent = lat;
      document.getElementById("long").textContent = lon;

      fetch(`https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lon}&format=json&apiKey=${API_KEY}`)
        .then(resp => resp.json())
        .then((result) => {
          if (result.results && result.results.length > 0) {
            const location = result.results[0];
            h2.style.display="none"

            const after = document.getElementById('afterlocation');
            after.innerHTML=`
            <h2>Your Current Time Zone Location</h2>
            <p><b>${location.street||"Unknown"},${location.city||"Unknown"},${location.county},${location.state},${location.country} </b></p>
            `

            document.getElementById("timezone").textContent = location.timezone?.name || "Unknown";
            document.getElementById("offset").textContent = location.timezone?.offset_STD || "Unknown";
            document.getElementById("dst").textContent = location.timezone?.offset_DST || "Unknown";
            document.getElementById("dstSeconds").textContent = location.timezone?.offset_DST_seconds || "Unknown";
            document.getElementById("country").textContent = location.country || "Unknown";
            document.getElementById("postcode").textContent = location.postcode || "Unknown";
            document.getElementById("city").textContent = location.city || location.county || "Unknown";
            document.getElementById("street").textContent=location.street||"Unknown";
             console.log(location)
          } else {
            const timezoneinfo=document.getElementById("timezone-info");
            timezoneinfo.style.display="none";
             document.getElementById("lat").textContent = "";
             document.getElementById("long").textContent = "";
            document.getElementById("error").innerHTML="<h2>Error Something went worng</h2>"
          }
        })
        .catch(err => console.error("Error fetching data:", err));
    },
    (error) => {
      console.error("Error getting location:", error.message);
    }
  );
} else {
  document.getElementById("error").innerHTML="<h2>Geolocation is supported by Browser</h2>"
}

}
getlocation();


document.getElementById("refreshbtn").addEventListener('click',()=>{
  getlocation();
})


const addressinfo=document.getElementById("address-info");
addressinfo.style.display="none";

document.getElementById("btn").addEventListener("click", () => {
  const address = document.getElementById("input").value.trim();

  if (!address) {
    alert("Please enter an address!");
    return;
  }

  fetch(`https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(address)}&format=json&apiKey=${API_KEY}`)
    .then(resp => resp.json())
    .then((result) => {
      const container = document.getElementById("address-info");
      container.innerHTML = ""; 
      addressinfo.style.display="block";
      if (result.results && result.results.length > 0) {
        const location = result.results[0];

        const htmlContent = `
          <p>Name Of Time Zone: <span>${location.timezone?.name || "Unknown"}</span></p>
          <p class="latlog">Lat: <span>${location.lat || "Unknown"}</span></p>
          <p class="latlog">Long: <span>${location.lon || "Unknown"}</span></p>
          <p>Offset STD: <span>${location.timezone?.offset_STD || "Unknown"}</span></p>
          <p>Offset DST: <span>${location.timezone?.offset_DST || "Unknown"}</span></p>
          <p>Offset DST Seconds: <span>${location.timezone?.offset_DST_seconds || "Unknown"}</span></p>
          <p>Country: <span>${location.country || "Unknown"}</span></p>
    
          <p>City: <span>${location.city || location.county || "Unknown"}</span></p>
        `;
        container.innerHTML = htmlContent;
        console.log(location)
      } else {
        container.textContent = "No results found";
      }
    })
    .catch(err => {
      console.error("Error fetching data:", err);
      document.getElementById("address-info").textContent = "Error fetching data";
    });
});

