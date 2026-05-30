    // Set Event Date
    const eventDate = new Date("June 30, 2026 12:00:00").getTime();

    const timer = setInterval(function(){

      const now = new Date().getTime();

      const distance = eventDate - now;

      // Time calculations
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));

      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
      );

      const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
      );

      const seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
      );

      // Display
      document.getElementById("days").innerHTML = days;
      document.getElementById("hours").innerHTML = hours;
      document.getElementById("minutes").innerHTML = minutes;
      document.getElementById("seconds").innerHTML = seconds;

      // When countdown ends
      if(distance < 0){

        clearInterval(timer);

        document.querySelector(".timer").style.display = "none";

        document.getElementById("message").innerHTML =
          "🎉 Event is Live! 🎉";
      }

    },1000);