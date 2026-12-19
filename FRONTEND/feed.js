const feedContainer = document.getElementById("feed-container");

async function loadPosts() {
  try {
    const response = await fetch("/posts");

    const data = await response.json();

    if (!response.ok) {
      throw new Error("Unable to fetch posts");
    }

    const posts = data.posts;

    feedContainer.innerHTML = "";

    // Latest posts first
    posts.reverse();

    posts.forEach((post) => {
      const postCard = document.createElement("div");
      postCard.classList.add("post-card");

      const image = document.createElement("img");
      image.src = post.image;
      image.alt = "Uploaded post";

      const caption = document.createElement("p");
      caption.textContent = post.caption;

      postCard.appendChild(image);
      postCard.appendChild(caption);

      feedContainer.appendChild(postCard);
    });

    if (posts.length === 0) {
      feedContainer.textContent = "No posts available yet.";
    }
  } catch (error) {
    console.log("Feed Error:", error);

    feedContainer.textContent = "Unable to load posts.";
  }
}

loadPosts();
