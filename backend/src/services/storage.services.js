const path = require("path");
const { ImageKit } = require("@imagekit/nodejs");

let client;

async function uploadFile(file, originalName = "") {
    client ||= new ImageKit({ privateKey: process.env.IMAGEKIT_PRIVATE_KEY });

    return client.files.upload({
        file,
        // Keep the extension so the file is served with the right audio type.
        fileName: "music_" + Date.now() + path.extname(originalName),
        folder: "yt-complete-backend/music",
    });
}

module.exports = { uploadFile };
