<script>
   document.querySelectorAll('.doodle-item').forEach(item => {
    item.addEventListener('click', () => {
        // Create a new random angle between -15 and 15 degrees
        const newRot = Math.floor(Math.random() * 30 - 15) + "deg";
        
        // Update the CSS variable so the animation uses the new angle
        item.style.setProperty('--rotation', newRot);
        
        // Add a quick visual "pop" to show it was clicked
        item.style.transition = "0.2s";
        item.style.transform = "scale(1.2)";
        
        setTimeout(() => {
            item.style.transition = "0.5s";
        }, 200);
    });
});
</script>