// the loader javascript file

function loader(aiOutputEl) {
    const loader = document.getElementById("load");
    
    if (aiOutputEl.value.trim() === "") {
        loader.classList.remove("hidden");
        console.log("error")
    }
    
    else {
        loader.classList.add("hidden");
    }
}