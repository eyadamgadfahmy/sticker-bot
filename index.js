const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

client.on('qr', qr => {
    qrcode.generate(qr, {small: true});
    console.log('امسح الكود ده من واتساب');
});

client.on('ready', () => {
    console.log('البوت اشتغل!');
});

client.on('message', async msg => {
    if (msg.hasMedia) {
        const media = await msg.downloadMedia();
        await msg.reply(media, undefined, { sendMediaAsSticker: true });
    }
});

client.initialize();
