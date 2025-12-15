const video = document.querySelector("#video");
const canvas = document.querySelector("#canvas");
const btn = document.querySelector("#btn-photo");
const coords = document.querySelector("#coords");
const ctx = canvas.getContext("2d");

let stream;

navigator.mediaDevices.getUserMedia({ video: true })
  .then(s => {
    stream = s;
    video.srcObject = stream;
  })
  .catch(() => alert("No se pudo acceder a la cámara"));

btn.addEventListener("click", () => {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  stream.getTracks().forEach(track => track.stop());
  video.srcObject = null;

  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude, longitude } = pos.coords;
      coords.textContent = `Lat: ${latitude}, Lng: ${longitude}`;
      coords.href = `https://www.google.com/maps?q=${latitude},${longitude}`;
    },
    () => {
      coords.textContent = "No se pudo obtener la ubicación";
    }
  );
});
