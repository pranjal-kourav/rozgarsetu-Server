import twilio from "twilio";
import dotenv from "dotenv"

dotenv.config();

const {
    TWILLIO_PHONE_NUMBER,
    TWILIO_ACCOUNT_SID,
    TWILIO_AUTH_TOKEN,
} = process.env;

const accountSid = TWILIO_ACCOUNT_SID;
const twillioPhoneNumber = TWILLIO_PHONE_NUMBER;
const authToken = TWILIO_AUTH_TOKEN;

const client = twilio(accountSid, authToken);


export async function createMessage(phoneNo, customText = "Hello") {
    const to = `whatsapp:+91${phoneNo}`;
    const from = `whatsapp:${twillioPhoneNumber}`;

    const templateMessage = await client.messages.create({
        contentSid: "HXb5b62575e6e4ff6129ad7c8efe1f983e",
        contentVariables: JSON.stringify({ 1: "22 July 2026", 2: "3:15pm" }),
        from,
        to,
    });

    const customMessage = await client.messages.create({
        body: customText,
        from,
        to,
    });

    console.log("Template Message SID:", templateMessage.sid);
    console.log("Custom Message SID:", customMessage.sid);
    return { templateMessage, customMessage };
}


/*

// Download the helper library from https://www.twilio.com/docs/node/install
const twilio = require("twilio"); // Or, for ESM: import twilio from "twilio";

// Find your Account SID and Auth Token at twilio.com/console
// and set the environment variables. See http://twil.io/secure
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

async function createMessage() {
  const message = await client.messages.create({
    contentSid: "HXb5b62575e6e4ff6129ad7c8efe1f983e",
    contentVariables: JSON.stringify({ 1: "22 July 2026", 2: "3:15pm" }),
    from: "whatsapp:+14155238886",
    to: "whatsapp:+16285550100",
  });

  console.log(message.body);
}

createMessage();

const express = require('express');
const { MessagingResponse } = require('twilio').twiml;

const app = express();

app.post('/whatsapp', (req, res) => {
  const twiml = new MessagingResponse();

  twiml.message('Message received! Hello again from the Twilio Sandbox for WhatsApp.');

  res.type('text/xml').send(twiml.toString());
});

app.listen(3000, () => {
  console.log('Express server listening on port 3000');
});
*/