API_URL="http://127.0.0.1:1289"


url_params = new URLSearchParams(window.location.search);
document.getElementById("pic-item").src = API_URL + "/image/" + url_params.get("pid");
