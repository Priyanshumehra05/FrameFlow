/*const Imagekit = require("@imagekit/nodejs");
const imagekit = new Imagekit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});
async function uploadFile(buffer) {
  const result = await imagekit.files.upload({
    file: buffer.toString("base64"),
    fileName: "image.jpg",
  });
  return result;
}

module.exports = uploadFile;*/

const Imagekit = require("@imagekit/nodejs");

const imagekit = new Imagekit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadFile(buffer) {
  try {
    const result = await imagekit.files.upload({
      file: buffer.toString("base64"),
      fileName: `image-${Date.now()}.jpg`,
    });

    console.log("ImageKit Upload Result:", result);

    return result;
  } catch (error) {
    console.log("ImageKit Upload Error:", error);

    throw error;
  }
}

module.exports = uploadFile;
