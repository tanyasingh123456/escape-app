let btn = document.getElementById("btn");
btn.addEventListener("click",()=>{
    confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
      });
      setTimeout(()=>{
        window.location.href = "escape.html";
      },3000)
});