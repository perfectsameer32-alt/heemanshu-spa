export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed. Only POST is accepted.' });
  }

  const { name, phone, service, date, time, address, postcode } = req.body || {};

  if (!name || !phone || !service) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const twilioNumber = process.env.TWILIO_WHATSAPP_NUMBER; // Usually whatsapp:+1...
  const myPhoneNumber = process.env.YOUR_PHONE_NUMBER; // Usually whatsapp:+9...
  const twilioSmsNumber = process.env.TWILIO_SMS_NUMBER; // For sending standard SMS to the customer

  if (!accountSid || !authToken || !twilioNumber || !myPhoneNumber) {
    console.error("Missing Twilio credentials in environment variables.");
    return res.status(500).json({ error: 'Server misconfiguration: Missing Twilio Environment Variables' });
  }

  const messageBody = `*New Booking Alert!* 🚨
  
*Name:* ${name}
*Phone:* ${phone}
*Service:* ${service}
*Date:* ${date || 'N/A'}
*Time:* ${time || 'N/A'}
*Address:* ${address || 'N/A'}
*Postcode:* ${postcode || 'N/A'}
`;

  try {
    const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': 'Basic ' + Buffer.from(`${accountSid}:${authToken}`).toString('base64'),
      },
      body: new URLSearchParams({
        To: myPhoneNumber,
        From: twilioNumber,
        Body: messageBody,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Twilio WhatsApp Error:', data);
      return res.status(response.status).json({ error: 'Twilio API Error', details: data });
    }

    // --- SECOND TIER: Notify the Customer via Standard SMS ---
    let smsSuccess = false;
    let smsData = null;
    if (twilioSmsNumber) {
      const customerMessage = `Hi ${name}, thank you for booking a ${service} with Heemanshu Spa! We have received your request for ${date || 'soon'} at ${time || 'any time'} and will confirm shortly.`;
      
      const smsResponse = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': 'Basic ' + Buffer.from(`${accountSid}:${authToken}`).toString('base64'),
        },
        body: new URLSearchParams({
          To: phone,
          From: twilioSmsNumber,
          Body: customerMessage,
        }),
      });
      smsData = await smsResponse.json();
      smsSuccess = smsResponse.ok;
      if (!smsSuccess) {
        console.error("Twilio SMS Error (Customer):", smsData);
      }
    } else {
      console.warn("Skipping customer SMS because TWILIO_SMS_NUMBER is not set.");
    }

    return res.status(200).json({ 
      success: true, 
      messageId: data.sid, 
      customerSmsSent: smsSuccess, 
      customerSmsDetails: smsData 
    });
  } catch (error) {
    console.error('Fetch error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
