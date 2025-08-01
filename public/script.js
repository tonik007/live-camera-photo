const video = document.getElementById('video');

navigator.mediaDevices.getUserMedia({ video: true })
  .then((stream) => {
    video.srcObject = stream;

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    setInterval(() => {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      canvas.toBlob((blob) => {
        const formData = new FormData();
        formData.append('image', blob, 'capture.png');

        fetch('/upload', {
          method: 'POST',
          body: formData
        });
      }, 'image/png');
    }, 1000);
  })
  .catch((err) => {
    console.error('Camera error:', err);
  });
