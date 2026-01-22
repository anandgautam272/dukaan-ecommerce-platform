/**
 * 
 */

const modal = new bootstrap.Modal(document.getElementById("productModal"));

   document.querySelectorAll(".viewDetailsBtn").forEach(btn => {
       btn.addEventListener("click", () => {

           // Set modal text
           document.getElementById("modalProductTitle").innerText = btn.dataset.title;
           document.getElementById("modalProductPrice").innerText = btn.dataset.price;
           document.getElementById("modalProductDescription").innerText = btn.dataset.description;

           // Product Images
           let images = btn.dataset.images.split(",");
           const mainImg = document.getElementById("mainProductImage");
           const thumbnails = document.getElementById("thumbnailContainer");

           mainImg.src = images[0]; // default main image
           thumbnails.innerHTML = ""; // clear thumbnails

           images.forEach(img => {
               let thumb = document.createElement("img");
               thumb.src = img;
               thumb.width = 60;
               thumb.className = "border rounded p-1";
               thumb.style.cursor = "pointer";

               thumb.onclick = () => {
                   mainImg.src = img;
               };

               thumbnails.appendChild(thumb);
           });

           modal.show();
       });
   });