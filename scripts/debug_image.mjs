import sharp from 'sharp';
const imagePath = 'C:/Users/HomePC/.gemini/antigravity/brain/393c7078-4045-4728-825a-b8fb6e154479/media__1772650173726.jpg';

sharp(imagePath)
    .metadata()
    .then(metadata => {
        console.log(JSON.stringify(metadata, null, 2));
    })
    .catch(err => {
        console.error(err);
    });
