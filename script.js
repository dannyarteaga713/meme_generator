document.addEventListener("DOMContentLoaded", function() {
    // Select our primary DOM layout connection points
    const memeForm = document.getElementById("meme-form");
    const memeGallery = document.getElementById("meme-gallery");

    // Form submission processing pipeline
    memeForm.addEventListener("submit", function(event) {
        // Halt default browser server-post reloading action
        event.preventDefault();

        // Extract input parameter string values directly
        const imgUrl = document.getElementById("image-url").value;
        const topText = document.getElementById("text-top").value;
        const bottomText = document.getElementById("text-bottom").value;

        // --- DOM Component Builder Phase ---

        // 1. Instantiate parent layout container node
        const memeWrapper = document.createElement("div");
        memeWrapper.classList.add("meme-container");

        // 2. Instantiate graphic node engine
        const memeImg = document.createElement("img");
        memeImg.src = imgUrl;
        memeImg.alt = "Meme canvas element";

        // 3. Instantiate structural text nodes (Forcing upper case representation)
        const topTextDiv = document.createElement("div");
        topTextDiv.classList.add("meme-text", "top");
        topTextDiv.innerText = topText.toUpperCase();

        const bottomTextDiv = document.createElement("div");
        bottomTextDiv.classList.add("meme-text", "bottom");
        bottomTextDiv.innerText = bottomText.toUpperCase();

        // 4. Instantiate contextual deletion controller button
        const removeButton = document.createElement("button");
        removeButton.classList.add("delete-btn");
        removeButton.innerText = "X";

        // --- Interactive Scope Engineering ---
        
        // This structural closure maps explicitly to the local element instances created above
        removeButton.addEventListener("click", function() {
            memeWrapper.remove();
        });

        // --- Structural Assembly & Tree Insertion ---
        memeWrapper.appendChild(memeImg);
        memeWrapper.appendChild(topTextDiv);
        memeWrapper.appendChild(bottomTextDiv);
        memeWrapper.appendChild(removeButton);

        // Append completed module straight onto view page matrix layout
        memeGallery.appendChild(memeWrapper);

        // Flush input values back to empty baseline states
        memeForm.reset();
    });
});