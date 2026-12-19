/*const postForm = document.getElementById("postForm");
postForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const image = document.getElementById("image").files[0];

  const caption = document.getElementById("caption").value;
  console.log("Selected image:", image);
  console.log("Caption:", caption);
});*/

const postForm = document.getElementById("postForm");

postForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const image = document.getElementById("image").files[0];

  const caption = document.getElementById("caption").value;

  // FormData create
  const formData = new FormData();

  formData.append("image", image);
  formData.append("caption", caption);

  try {
    const response = await fetch("/create-post", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (response.ok) {
      alert("Post uploaded successfully!");

      console.log(data);

      window.location.href = "feed.html";
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.log("Upload Error:", error);

    alert("Something went wrong!");
  }
});
